vector<int> parent;
vector<int> depth;
void dfs(const Graph& g, int u, int p) {
    trace("enter", u, "Enter " + to_string(u));
    parent[u] = p;
    if (p != -1) depth[u] = depth[p] + 1;
    for (const Edge& edge : g.adj[u]) {
        int v = edge.to;
        if (v == p) continue;
        dfs(g, v, u);
    }
    trace("finish", u, "Finish " + to_string(u));
}

void solve(const Graph& g, int root, int target) {
    parent.resize(g.adj.size());
    depth.resize(g.adj.size());
    dfs(g, root, -1);
    printValues("Parents", vector<int>(parent.begin()+BASE, parent.end()));
    printValues("Depths", vector<int>(depth.begin()+BASE, depth.end()));
}
