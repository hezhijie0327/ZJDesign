/** The tag graph shape + the co-occurrence builder the graph card's
 *  hosts share: nodes are concept tags sized by use count, edges are
 *  co-occurrence within one tagged row.  A host with server-aggregated
 *  graphs feeds `TagGraphCard` directly; a host holding tagged rows
 *  (memories, threads) builds the lens client-side with `coTagGraph`. */

export interface TagGraphNode {
  tag: string;
  uses: number;
}

export interface TagGraphEdge {
  a: string;
  b: string;
  w: number;
}

export interface TagGraph {
  nodes: TagGraphNode[];
  edges: TagGraphEdge[];
}

/** Build the co-occurrence graph over any rows that carry concept tags:
 *  the top-40 tags by use count become nodes, two tags sharing a row
 *  gain an edge whose weight is the number of shared rows. */
export function coTagGraph(rows: Array<{ tags: string[] }>): TagGraph {
  const uses = new Map<string, number>();
  for (const row of rows) {
    for (const tag of row.tags) {
      uses.set(tag, (uses.get(tag) ?? 0) + 1);
    }
  }
  const nodes = [...uses.entries()]
    .map(([tag, count]) => ({ tag, uses: count }))
    .sort((a, b) => b.uses - a.uses)
    .slice(0, 40);
  const kept = new Set(nodes.map((node) => node.tag));
  const edges = new Map<string, { a: string; b: string; w: number }>();
  for (const row of rows) {
    const tags = row.tags.filter((tag) => kept.has(tag));
    for (let i = 0; i < tags.length; i++) {
      const a = tags[i];
      if (!a) {
        continue;
      }
      for (let j = i + 1; j < tags.length; j++) {
        const b = tags[j];
        if (!b) {
          continue;
        }
        const key = a < b ? `${a}\u0000${b}` : `${b}\u0000${a}`;
        const edge = edges.get(key);
        if (edge) {
          edge.w += 1;
        } else {
          edges.set(key, a < b ? { a, b, w: 1 } : { a: b, b: a, w: 1 });
        }
      }
    }
  }
  return { nodes, edges: [...edges.values()] };
}
