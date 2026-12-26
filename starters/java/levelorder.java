    static void solve(Graph g, int root, int target) {
        Queue<Integer> q = new ArrayDeque<>();
        int[] parent = new int[g.adj.size()];
        List<Integer> order = new ArrayList<>();
        parent[root] = -1;
        q.add(root);
        while (!q.isEmpty()) {
            int u = q.remove();
            trace("enter", u, "Take " + u);
            order.add(u);
            for (Edge e : g.adj.get(u)) {
                if (e.to == parent[u]) continue;
                parent[e.to] = u;
                q.add(e.to);
                trace("discover", e.to, "Queue " + e.to, e.id);
            }
            trace("finish", u, "Finish " + u);
        }
        System.out.print("Order:");
        for (int v : order) System.out.print(" " + v);
        System.out.println();
    }
