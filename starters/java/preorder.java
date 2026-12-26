    static List<Integer> answer = new ArrayList<>();
    static void dfs(Graph g, int u, int p) {
        trace("enter", u, "Enter " + u);
        answer.add(u);
        for (Edge edge : g.adj.get(u)) {
            int v = edge.to;
            if (v == p) continue;
            dfs(g, v, u);
        }
        trace("finish", u, "Finish " + u);
    }

    static void solve(Graph g, int root, int target) {
        dfs(g, root, -1);
        System.out.print("Order:");
        for (int v : answer) System.out.print(" " + v);
        System.out.println();
    }
