    static int best = 0;
    static int dfs(Graph g, int u, int p) {
        trace("enter", u, "Enter " + u);
        int first = 0, second = 0;
        for (Edge edge : g.adj.get(u)) {
            int v = edge.to;
            if (v == p) continue;
            int arm = 1 + dfs(g, v, u);
            if (arm > first) {
                second = first;
                first = arm;
            } else if (arm > second) {
                second = arm;
            }
        }
        best = Math.max(best, first + second);
        trace("finish", u, "Finish " + u);
        return first;
    }

    static void solve(Graph g, int root, int target) {
        dfs(g, root, -1);
        System.out.println("Diameter: " + best + " edges");
    }
