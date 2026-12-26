def solve(vertices, adj, edges, root, target):
    size = [0] * len(adj)

    def dfs(u, p):
        size[u] = 1
        trace("enter", u, f"Enter {u}")
        for v, _, _ in adj[u]:
            if v == p:
                continue
            dfs(v, u)
            size[u] += size[v]

        trace("finish", u, f"Finish {u}")

    dfs(root, -1)
    print("Sizes:", *size[BASE:])
