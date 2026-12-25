export interface ChatTreeNode<T = unknown> {
  id: string;
  parentId: string | null;
  childrenIds: string[];
  role: string;
  /** Host-owned payload (body text, attachments, metadata); pure helpers never read it. */
  data?: T;
}

export interface ChatTreeState<T = unknown> {
  nodes: Record<string, ChatTreeNode<T>>;
  currentId: string | null;
  /** Explicit root ordering; falls back to insertion order of parentId === null nodes. */
  rootIds?: string[];
}

export function getRootIds<T>(tree: ChatTreeState<T>): string[] {
  if (tree.rootIds) {
    return tree.rootIds.filter((id) => tree.nodes[id]?.parentId === null);
  }
  return Object.values(tree.nodes)
    .filter((node) => node.parentId === null)
    .map((node) => node.id);
}

export function getActiveBranch<T>(
  tree: ChatTreeState<T>,
  opts?: { maxCount?: number; branchPointId?: string },
): ChatTreeNode<T>[] {
  const chain: ChatTreeNode<T>[] = [];
  const visited = new Set<string>();
  let cursor = tree.currentId;

  while (cursor !== null && !visited.has(cursor)) {
    visited.add(cursor);
    const node = tree.nodes[cursor];
    if (!node) break;
    chain.push(node);
    if (opts?.branchPointId !== undefined && node.id === opts.branchPointId) break;
    cursor = node.parentId;
  }

  chain.reverse();
  if (opts?.maxCount !== undefined) {
    if (opts.maxCount <= 0) return [];
    return chain.slice(Math.max(0, chain.length - opts.maxCount));
  }
  return chain;
}

export function getDeepestLeafId<T>(tree: ChatTreeState<T>, id: string | null): string | null {
  const startId = id ?? getRootIds(tree).at(-1) ?? null;
  if (startId === null || !tree.nodes[startId]) return null;

  let current = startId;
  const visited = new Set<string>();
  while (!visited.has(current)) {
    visited.add(current);
    const node = tree.nodes[current];
    if (!node) return current;

    let nextChild: string | null = null;
    for (let i = node.childrenIds.length - 1; i >= 0; i -= 1) {
      const childId = node.childrenIds[i];
      if (childId !== undefined && tree.nodes[childId] !== undefined) {
        nextChild = childId;
        break;
      }
    }
    if (nextChild === null || visited.has(nextChild)) return current;
    current = nextChild;
  }
  return current;
}

export function getBranchSiblings<T>(tree: ChatTreeState<T>, id: string): { ids: string[]; index: number } | null {
  const node = tree.nodes[id];
  if (!node) return null;

  const parent = node.parentId !== null ? tree.nodes[node.parentId] : undefined;
  const sourceIds = parent ? parent.childrenIds : getRootIds(tree);
  const ids = sourceIds.filter((childId) => {
    const sibling = tree.nodes[childId];
    return sibling !== undefined && sibling.role !== "tool";
  });
  const index = ids.indexOf(id);
  if (index === -1) return null;
  return { ids, index };
}

export function selectSibling<T>(tree: ChatTreeState<T>, nodeId: string, nextIndex: number): ChatTreeState<T> {
  const siblings = getBranchSiblings(tree, nodeId);
  if (!siblings || siblings.ids.length === 0) return { ...tree };
  const rawIndex = Number.isFinite(nextIndex) ? Math.trunc(nextIndex) : 0;
  const clamped = Math.min(Math.max(rawIndex, 0), siblings.ids.length - 1);
  const targetId = siblings.ids[clamped];
  if (targetId === undefined) return { ...tree };
  return { ...tree, currentId: getDeepestLeafId(tree, targetId) };
}

function appendSibling<T>(tree: ChatTreeState<T>, nodeId: string, nextData: T, newId: string): ChatTreeState<T> {
  const node = tree.nodes[nodeId];
  if (!node) return { ...tree };

  const nextNode: ChatTreeNode<T> = {
    id: newId,
    parentId: node.parentId,
    childrenIds: [],
    role: node.role,
    data: nextData,
  };
  const nodes: Record<string, ChatTreeNode<T>> = {
    ...tree.nodes,
    [newId]: nextNode,
  };

  const parent = node.parentId !== null ? tree.nodes[node.parentId] : undefined;
  let rootIds = tree.rootIds;
  if (parent) {
    nodes[parent.id] = {
      ...parent,
      childrenIds: [...parent.childrenIds.filter((id) => id !== newId), newId],
    };
  } else if (node.parentId === null) {
    rootIds = [...getRootIds(tree).filter((id) => id !== newId), newId];
  }

  return { ...tree, nodes, rootIds, currentId: newId };
}

export function forkEditUserMessage<T>(
  tree: ChatTreeState<T>,
  nodeId: string,
  nextData: T,
  newId: string,
): ChatTreeState<T> {
  return appendSibling(tree, nodeId, nextData, newId);
}

export function saveAssistantCopy<T>(
  tree: ChatTreeState<T>,
  nodeId: string,
  nextData: T,
  newId: string,
): ChatTreeState<T> {
  return appendSibling(tree, nodeId, nextData, newId);
}

export function updateNodeData<T>(tree: ChatTreeState<T>, nodeId: string, nextData: T): ChatTreeState<T> {
  const node = tree.nodes[nodeId];
  if (!node) return { ...tree };
  return {
    ...tree,
    nodes: {
      ...tree.nodes,
      [nodeId]: { ...node, data: nextData },
    },
  };
}

export function deleteBranchTurn<T>(tree: ChatTreeState<T>, nodeId: string): ChatTreeState<T> {
  const node = tree.nodes[nodeId];
  if (!node) return { ...tree };

  const deleted = new Set<string>([nodeId, ...node.childrenIds]);
  const ancestorId =
    node.parentId !== null && tree.nodes[node.parentId] !== undefined && !deleted.has(node.parentId)
      ? node.parentId
      : null;

  const grandchildren: string[] = [];
  for (const childId of node.childrenIds) {
    const child = tree.nodes[childId];
    if (!child) continue;
    for (const grandId of child.childrenIds) {
      if (!deleted.has(grandId) && tree.nodes[grandId] && !grandchildren.includes(grandId)) {
        grandchildren.push(grandId);
      }
    }
  }

  const nodes: Record<string, ChatTreeNode<T>> = {};
  for (const [id, item] of Object.entries(tree.nodes)) {
    if (deleted.has(id)) continue;
    nodes[id] = {
      ...item,
      childrenIds: item.childrenIds.filter((childId) => !deleted.has(childId)),
    };
  }

  for (const grandId of grandchildren) {
    const grand = nodes[grandId];
    if (!grand) continue;
    nodes[grandId] = { ...grand, parentId: ancestorId };
    if (ancestorId !== null) {
      const ancestor = nodes[ancestorId];
      if (ancestor && !ancestor.childrenIds.includes(grandId)) {
        nodes[ancestorId] = { ...ancestor, childrenIds: [...ancestor.childrenIds, grandId] };
      }
    }
  }

  const rootIds = getRootIds(tree).filter((id) => !deleted.has(id) && nodes[id]?.parentId === null);
  for (const id of Object.keys(nodes)) {
    if (nodes[id]?.parentId === null && !rootIds.includes(id)) {
      rootIds.push(id);
    }
  }

  const nextState: ChatTreeState<T> = {
    ...tree,
    nodes,
    rootIds,
    currentId: null,
  };
  return {
    ...nextState,
    currentId: getDeepestLeafId(nextState, ancestorId),
  };
}

export function pruneToChain<T>(
  tree: ChatTreeState<T>,
  nodeId: string,
): { nodes: Record<string, ChatTreeNode<T>>; ids: string[] } {
  const chain: string[] = [];
  const visited = new Set<string>();
  let cursor: string | null = nodeId;

  while (cursor !== null && !visited.has(cursor)) {
    visited.add(cursor);
    const node: ChatTreeNode<T> | undefined = tree.nodes[cursor];
    if (!node) break;
    chain.push(node.id);
    cursor = node.parentId;
  }

  chain.reverse();
  const ids = [...chain];
  const nodes: Record<string, ChatTreeNode<T>> = {};
  for (let i = 0; i < ids.length; i += 1) {
    const id = ids[i];
    if (id === undefined) continue;
    const node = tree.nodes[id];
    if (!node) continue;
    const childId = ids[i + 1];
    nodes[id] = {
      ...node,
      parentId: i === 0 ? null : (ids[i - 1] ?? null),
      childrenIds: childId !== undefined ? [childId] : [],
    };
  }
  return { nodes, ids };
}
