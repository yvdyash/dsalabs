def solve(vertices, adj, edges, root, target):
    parent = [0] * len(adj)
    depth = [0] * len(adj)

    def dfs(u, p):
        parent[u] = p
        if p != -1:
            depth[u] = depth[p] + 1
        trace("enter", u, f"Enter {u}")
        for v, _, _ in adj[u]:
            if v == p:
                continue
            dfs(v, u)

        trace("finish", u, f"Finish {u}")

    dfs(root, -1)
    print("Parents:", *parent[BASE:])
    print("Depths:", *depth[BASE:])
