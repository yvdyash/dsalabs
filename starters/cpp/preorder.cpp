vector<int> answer;
void dfs(const Graph& g, int u, int p) {
    trace("enter", u, "Enter " + to_string(u));
    answer.push_back(u);
    for (const Edge& edge : g.adj[u]) {
        int v = edge.to;
        if (v == p) continue;
        dfs(g, v, u);
    }
    trace("finish", u, "Finish " + to_string(u));
}

void solve(const Graph& g, int root, int target) {
    dfs(g, root, -1);
    printValues("Order", answer);
}
