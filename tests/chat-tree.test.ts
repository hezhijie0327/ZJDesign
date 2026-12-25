import { describe, expect, it } from "vitest";

import type { ChatTreeState } from "../src/chat/chatTree.ts";
import {
  deleteBranchTurn,
  forkEditUserMessage,
  getActiveBranch,
  getBranchSiblings,
  getDeepestLeafId,
  getRootIds,
  pruneToChain,
  saveAssistantCopy,
  selectSibling,
  updateNodeData,
} from "../src/chat/chatTree.ts";

function makeTree(): ChatTreeState<string> {
  return {
    currentId: "a4",
    nodes: {
      u1: { id: "u1", parentId: null, childrenIds: ["a1", "a2", "a3"], role: "user", data: "root question" },
      a1: { id: "a1", parentId: "u1", childrenIds: [], role: "assistant", data: "answer 1" },
      a2: { id: "a2", parentId: "u1", childrenIds: ["u2", "tool1", "u2b"], role: "assistant", data: "answer 2" },
      u2: { id: "u2", parentId: "a2", childrenIds: ["a4"], role: "user", data: "follow up" },
      a4: { id: "a4", parentId: "u2", childrenIds: [], role: "assistant", data: "answer 4" },
      tool1: { id: "tool1", parentId: "a2", childrenIds: [], role: "tool", data: "tool output" },
      u2b: { id: "u2b", parentId: "a2", childrenIds: ["u2b_a"], role: "user", data: "follow up alt" },
      u2b_a: { id: "u2b_a", parentId: "u2b", childrenIds: [], role: "assistant", data: "alt answer" },
      a3: { id: "a3", parentId: "u1", childrenIds: ["a3c"], role: "assistant", data: "answer 3" },
      a3c: { id: "a3c", parentId: "a3", childrenIds: [], role: "assistant", data: "answer 3 child" },
      r1: { id: "r1", parentId: null, childrenIds: ["ra"], role: "user", data: "second root" },
      ra: { id: "ra", parentId: "r1", childrenIds: [], role: "assistant", data: "root answer" },
    },
  };
}

function expectConsistentLinks(tree: ChatTreeState<string>): void {
  const roots = getRootIds(tree);
  const seenFromRoots = new Set<string>();
  for (const rootId of roots) {
    expect(tree.nodes[rootId]?.parentId).toBeNull();
  }
  for (const [id, node] of Object.entries(tree.nodes)) {
    if (node.parentId === null) {
      expect(roots).toContain(id);
    } else {
      const parent = tree.nodes[node.parentId];
      expect(parent, `parent of ${id} survives`).toBeDefined();
      expect(parent?.childrenIds).toContain(id);
    }
    for (const childId of node.childrenIds) {
      expect(tree.nodes[childId]?.parentId).toBe(id);
    }
  }
  const queue = [...roots];
  while (queue.length > 0) {
    const id = queue.shift();
    if (id === undefined || seenFromRoots.has(id)) continue;
    seenFromRoots.add(id);
    const node = tree.nodes[id];
    if (node) queue.push(...node.childrenIds);
  }
  expect(seenFromRoots.size).toBe(Object.keys(tree.nodes).length);
}

describe("chatTree roots and active branch", () => {
  it("getRootIds prefers explicit rootIds filtered to valid roots and falls back to insertion order", () => {
    const tree = makeTree();
    expect(getRootIds(tree)).toEqual(["u1", "r1"]);
    const explicit: ChatTreeState<string> = {
      ...tree,
      rootIds: ["r1", "missing", "a1", "u1", "r1"],
    };
    expect(getRootIds(explicit)).toEqual(["r1", "u1", "r1"]);
  });

  it("getActiveBranch walks currentId back to root, supports branchPointId and maxCount", () => {
    const tree = makeTree();
    expect(getActiveBranch(tree).map((n) => n.id)).toEqual(["u1", "a2", "u2", "a4"]);
    expect(getActiveBranch(tree, { maxCount: 2 }).map((n) => n.id)).toEqual(["u2", "a4"]);
    expect(getActiveBranch(tree, { maxCount: 0 })).toEqual([]);
    expect(getActiveBranch(tree, { branchPointId: "a2" }).map((n) => n.id)).toEqual(["a2", "u2", "a4"]);
    expect(getActiveBranch({ ...tree, currentId: "missing" })).toEqual([]);
    expect(getActiveBranch({ ...tree, currentId: null })).toEqual([]);
  });

  it("survives self-loops and parent cycles without hanging", () => {
    const cyclic: ChatTreeState<string> = {
      currentId: "x",
      nodes: {
        x: { id: "x", parentId: "y", childrenIds: ["y"], role: "user" },
        y: { id: "y", parentId: "x", childrenIds: ["x"], role: "assistant" },
        self: { id: "self", parentId: null, childrenIds: ["self"], role: "assistant" },
      },
    };
    const branch = getActiveBranch(cyclic);
    expect(branch.map((n) => n.id)).toEqual(["y", "x"]);
    expect(getDeepestLeafId(cyclic, "self")).toBe("self");
    expect(["x", "y"]).toContain(getDeepestLeafId(cyclic, "x"));
  });

  it("getDeepestLeafId follows the last existing child down to a leaf", () => {
    const tree = makeTree();
    expect(getDeepestLeafId(tree, "u1")).toBe("a3c");
    expect(getDeepestLeafId(tree, "a2")).toBe("u2b_a");
    expect(getDeepestLeafId(tree, null)).toBe("ra");
    expect(getDeepestLeafId(tree, "missing")).toBeNull();
    expect(getDeepestLeafId({ nodes: {}, currentId: null }, null)).toBeNull();
  });
});

describe("chatTree branch navigation and forks", () => {
  it("getBranchSiblings returns ordered non-tool siblings for root and child levels", () => {
    const tree = makeTree();
    expect(getBranchSiblings(tree, "u2")).toEqual({ ids: ["u2", "u2b"], index: 0 });
    expect(getBranchSiblings(tree, "u2b")).toEqual({ ids: ["u2", "u2b"], index: 1 });
    expect(getBranchSiblings(tree, "r1")).toEqual({ ids: ["u1", "r1"], index: 1 });
    expect(getBranchSiblings(tree, "tool1")).toBeNull();
    expect(getBranchSiblings(tree, "missing")).toBeNull();
  });

  it("selectSibling clamps the index and moves currentId to the target sibling deepest leaf", () => {
    const tree = makeTree();
    const before = JSON.stringify(tree);
    const next = selectSibling(tree, "u2", 1);
    expect(next.currentId).toBe("u2b_a");
    expect(next.nodes).toBe(tree.nodes);
    expect(selectSibling(tree, "a2", 99).currentId).toBe("a3c");
    expect(selectSibling(tree, "a2", -5).currentId).toBe("a1");
    expect(selectSibling(tree, "missing", 0).currentId).toBe("a4");
    expect(JSON.stringify(tree)).toBe(before);
  });

  it("forkEditUserMessage appends an edited sibling without altering the original branch", () => {
    const tree = makeTree();
    const before = JSON.stringify(tree);
    const next = forkEditUserMessage(tree, "u2", "edited question", "u2-edit");

    expect(next.currentId).toBe("u2-edit");
    expect(next.nodes["u2-edit"]).toEqual({
      id: "u2-edit",
      parentId: "a2",
      childrenIds: [],
      role: "user",
      data: "edited question",
    });
    expect(next.nodes.a2?.childrenIds).toEqual(["u2", "tool1", "u2b", "u2-edit"]);
    expect(next.nodes.u2?.data).toBe("follow up");
    expect(getActiveBranch(next).map((n) => n.id)).toEqual(["u1", "a2", "u2-edit"]);

    const rootFork = forkEditUserMessage(tree, "u1", "root v2", "u1-v2");
    expect(getRootIds(rootFork)).toEqual(["u1", "r1", "u1-v2"]);
    expect(rootFork.nodes["u1-v2"]?.parentId).toBeNull();
    expect(rootFork.currentId).toBe("u1-v2");
    expect(JSON.stringify(tree)).toBe(before);
  });

  it("saveAssistantCopy adds a sibling copy only and updateNodeData patches data in place", () => {
    const tree = makeTree();
    const before = JSON.stringify(tree);
    const copy = saveAssistantCopy(tree, "a1", "answer 1 copy", "a1-copy");
    expect(copy.currentId).toBe("a1-copy");
    expect(copy.nodes["a1-copy"]?.parentId).toBe("u1");
    expect(copy.nodes["a1-copy"]?.role).toBe("assistant");
    expect(copy.nodes["a1-copy"]?.childrenIds).toEqual([]);
    expect(copy.nodes.u1?.childrenIds).toEqual(["a1", "a2", "a3", "a1-copy"]);
    expect(Object.keys(copy.nodes)).toHaveLength(Object.keys(tree.nodes).length + 1);
    expectConsistentLinks(copy);

    const patched = updateNodeData(tree, "a1", "patched answer");
    expect(patched.nodes.a1?.data).toBe("patched answer");
    expect(patched.nodes.a1?.childrenIds).toEqual([]);
    expect(patched.currentId).toBe("a4");
    expect(patched.nodes.a2).toBe(tree.nodes.a2);
    expect(JSON.stringify(tree)).toBe(before);
  });
});

describe("chatTree deleteBranchTurn and pruneToChain", () => {
  it("deletes a turn, reparents grandchildren to the nearest surviving ancestor, and updates currentId", () => {
    const tree = makeTree();
    const before = JSON.stringify(tree);
    const next = deleteBranchTurn(tree, "a2");

    for (const removed of ["a2", "u2", "tool1", "u2b"]) {
      expect(next.nodes[removed]).toBeUndefined();
    }
    expect(next.nodes.u1?.childrenIds).toEqual(["a1", "a3", "a4", "u2b_a"]);
    expect(next.nodes.a4?.parentId).toBe("u1");
    expect(next.nodes.u2b_a?.parentId).toBe("u1");
    expect(next.currentId).toBe("u2b_a");
    expectConsistentLinks(next);
    expect(JSON.stringify(tree)).toBe(before);
  });

  it("reparents grandchildren of a deleted root turn back to the root list without orphans", () => {
    const tree = makeTree();
    const before = JSON.stringify(tree);
    const next = deleteBranchTurn(tree, "u1");

    expect(next.nodes.u1).toBeUndefined();
    expect(next.nodes.a1).toBeUndefined();
    expect(next.nodes.a2).toBeUndefined();
    expect(next.nodes.a3).toBeUndefined();
    expect(next.nodes.u2?.parentId).toBeNull();
    expect(next.nodes.a3c?.parentId).toBeNull();
    expect(next.nodes.u2?.childrenIds).toEqual(["a4"]);
    expect(next.nodes.a4?.parentId).toBe("u2");
    expect(getRootIds(next)).toEqual(expect.arrayContaining(["r1", "u2", "tool1", "u2b", "a3c"]));
    expect(getRootIds(next)).not.toContain("u1");
    expect(next.currentId).not.toBeNull();
    expect(next.currentId !== null && next.nodes[next.currentId]).toBeTruthy();
    expectConsistentLinks(next);
    expect(JSON.stringify(tree)).toBe(before);
  });

  it("pruneToChain keeps only the root-to-node chain and leaves input untouched", () => {
    const tree = makeTree();
    const before = JSON.stringify(tree);
    const pruned = pruneToChain(tree, "u2");

    expect(pruned.ids).toEqual(["u1", "a2", "u2"]);
    expect(Object.keys(pruned.nodes)).toEqual(["u1", "a2", "u2"]);
    expect(pruned.nodes.u1?.parentId).toBeNull();
    expect(pruned.nodes.u1?.childrenIds).toEqual(["a2"]);
    expect(pruned.nodes.a2?.childrenIds).toEqual(["u2"]);
    expect(pruned.nodes.u2?.childrenIds).toEqual([]);
    expect(pruneToChain(tree, "missing")).toEqual({ nodes: {}, ids: [] });
    expect(JSON.stringify(tree)).toBe(before);
  });
});
