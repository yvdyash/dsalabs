    static int[] parent;
    static int[] depth;
    static void dfs(Graph g, int u, int p) {
        trace("enter", u, "Enter " + u);
        parent[u] = p;
        if (p != -1) depth[u] = depth[p] + 1;
        for (Edge edge : g.adj.get(u)) {
            int v = edge.to;
            if (v == p) continue;
            dfs(g, v, u);
        }
        trace("finish", u, "Finish " + u);
    }

    static void solve(Graph g, int root, int target) {
        parent = new int[g.adj.size()];
        depth = new int[g.adj.size()];
        dfs(g, root, -1);
        System.out.print("Parents:");
        for (int v = BASE; v < BASE + g.n; v++) System.out.print(" " + parent[v]);
        System.out.println();
        System.out.print("Depths:");
        for (int v = BASE; v < BASE + g.n; v++) System.out.print(" " + depth[v]);
        System.out.println();
    }
