def solve(vertices, adj, edges, root, target):
    answer = []

    def dfs(u, p):

        trace("enter", u, f"Enter {u}")
        for v, _, _ in adj[u]:
            if v == p:
                continue
            dfs(v, u)

        answer.append(u)
        trace("finish", u, f"Finish {u}")

    dfs(root, -1)
    print("Order:", *answer)
