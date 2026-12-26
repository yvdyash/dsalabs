from collections import deque

def solve(vertices, adj, edges, root, target):
    q = deque([(root, -1)])
    order = []
    while q:
        u, parent = q.popleft()
        trace("enter", u, f"Take {u}")
        order.append(u)
        for v, _, edge_id in adj[u]:
            if v == parent:
                continue
            q.append((v, u))
            trace("discover", v, f"Queue {v}", edge_id)
        trace("finish", u, f"Finish {u}")
    print("Order:", *order)
