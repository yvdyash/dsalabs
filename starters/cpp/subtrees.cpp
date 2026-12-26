vector<int> subtree;
void dfs(const Graph& g, int u, int p) {
    trace("enter", u, "Enter " + to_string(u));
    subtree[u] = 1;
    for (const Edge& edge : g.adj[u]) {
        int v = edge.to;
        if (v == p) continue;
        dfs(g, v, u);
        subtree[u] += subtree[v];
    }
    trace("finish", u, "Finish " + to_string(u));
}

void solve(const Graph& g, int root, int target) {
    subtree.resize(g.adj.size());
    dfs(g, root, -1);
    printValues("Sizes", vector<int>(subtree.begin()+BASE, subtree.end()));
}
