int best = 0;
int dfs(const Graph& g, int u, int p) {
    trace("enter", u, "Enter " + to_string(u));
    int first = 0, second = 0;
    for (const Edge& edge : g.adj[u]) {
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
    best = max(best, first + second);
    trace("finish", u, "Finish " + to_string(u));
    return first;
}

void solve(const Graph& g, int root, int target) {
    dfs(g, root, -1);
    cout << "Diameter: " << best << " edges" << endl;
}
