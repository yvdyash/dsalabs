    static int[] size;
    static void dfs(Graph g, int u, int p) {
        trace("enter", u, "Enter " + u);
        size[u] = 1;
        for (Edge edge : g.adj.get(u)) {
            int v = edge.to;
            if (v == p) continue;
            dfs(g, v, u);
            size[u] += size[v];
        }
        trace("finish", u, "Finish " + u);
    }

    static void solve(Graph g, int root, int target) {
        size = new int[g.adj.size()];
        dfs(g, root, -1);
        System.out.print("Sizes:");
        for (int v = BASE; v < BASE + g.n; v++) System.out.print(" " + size[v]);
        System.out.println();
    }
