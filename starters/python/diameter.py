def solve(vertices, adj, edges, root, target):
    best = 0

    def dfs(u, p):
        nonlocal best
        first = second = 0
        trace("enter", u, f"Enter {u}")
        for v, _, _ in adj[u]:
            if v == p:
                continue
            arm = 1 + dfs(v, u)
            if arm > first:
                second, first = first, arm
            elif arm > second:
                second = arm
        best = max(best, first + second)
        trace("finish", u, f"Finish {u}")
        return first

    dfs(root, -1)
    print("Diameter:", best, "edges")
