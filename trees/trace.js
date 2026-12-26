import { recorder } from "../algorithms/trace.js";
import { isTree } from "./model.js";

export function treeTrace(id, tree, root) {
  if (!isTree(id) || !tree.nodes.includes(root))
    throw Error("Select a valid algorithm and root.");
  const { state: s, emit, frames } = recorder(tree, root);
  s.parents = { [root]: null };
  let longest = 0,
    path = [];
  function visit(u, parent, depth, edge) {
    s.work.push(u);
    s.visited.push(u);
    s.parents[u] = parent;
    if (id === "subtrees") s.values[u] = 1;
    if (id === "preorder") s.order.push(u);
    if (id === "depths") s.values[u] = depth;
    let size = 1,
      first = [],
      second = [];
    const start =
      parent === null
        ? `Root ${u} has no parent.`
        : `Follow ${parent} → ${u}. Depth = ${depth - 1} + 1 = ${depth}.`;
    emit(
      "Enter",
      start +
        (id === "preorder"
          ? ` Output ${u} before its children.`
          : id === "postorder"
            ? " Wait for every child before writing this vertex."
            : id === "subtrees"
              ? " Count this vertex once."
              : ""),
      u,
      edge,
    );
    for (const { v, id: e } of tree.adj[u]) {
      if (v === parent) continue;
      const child = visit(v, u, depth + 1, e);
      size += child.size;
      if (id === "subtrees") {
        s.values[u] = size;
        emit(
          "Combine",
          `Child ${v} contributes ${child.size}. Vertex ${u} now counts ${size} including itself.`,
          u,
          e,
        );
      }
      if (id === "diameter") {
        const arm = [e, ...child.arm];
        if (arm.length > first.length) {
          second = first;
          first = arm;
        } else if (arm.length > second.length) second = arm;
        emit(
          "Combine",
          `Through child ${v} we can descend ${arm.length} edges. The two longest different arms at ${u} have lengths ${first.length} and ${second.length}.`,
          u,
          e,
        );
      }
    }
    if (id === "subtrees") s.values[u] = size;
    if (id === "postorder") s.order.push(u);
    if (id === "diameter") {
      s.values[u] = first.length;
      if (first.length + second.length > longest) {
        path = [...first, ...second];
        longest = path.length;
      }
      s.marked = path;
      s.best = longest;
    }
    s.finished.push(u);
    s.work.pop();
    const message = {
      preorder: `Return from ${u}. It was already printed on entry.`,
      postorder: `All children of ${u} are complete. Output ${u} now.`,
      depths: `Finish ${u} at depth ${depth}.`,
      subtrees: `The subtree of ${u} contains ${size} vertices.`,
      diameter: `At ${u}, join ${first.length} + ${second.length} edges. Best anywhere so far = ${longest}.`,
    };
    emit("Finish", message[id], u);
    return { size, arm: first };
  }
  if (id === "levelorder") {
    s.work.push(root);
    s.visited.push(root);
    s.values[root] = 0;
    while (s.work.length) {
      const u = s.work.shift();
      s.order.push(u);
      emit(
        "Enter",
        `Take ${u} from the front at level ${s.values[u]}. Output it now.`,
        u,
      );
      for (const { v, id: e } of tree.adj[u]) {
        if (v === s.parents[u]) continue;
        s.parents[v] = u;
        s.work.push(v);
        s.visited.push(v);
        s.values[v] = s.values[u] + 1;
        emit(
          "Discover",
          `Append child ${v} behind everyone already waiting. Its level is ${s.values[v]}.`,
          v,
          e,
        );
      }
      s.finished.push(u);
      emit("Finish", `All children of ${u} have joined the queue.`, u);
    }
  } else visit(root, null, 0, null);
  const values = tree.nodes.map((v) => s.values[v]).join(" ");
  const result =
    id === "diameter"
      ? `Diameter: ${longest} edges`
      : id === "subtrees"
        ? `Sizes: ${values}`
        : id === "depths"
          ? `Parents: ${tree.nodes.map((v) => s.parents[v] ?? -1).join(" ")} · Depths: ${values}`
          : `Order: ${s.order.join(" ")}`;
  emit("Result", result);
  return frames;
}
