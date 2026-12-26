void solve(const Graph& g, int root, int target) {
    queue<pair<int,int>> q;
    vector<int> order;
    q.push({root, -1});
    while (!q.empty()) {
        auto [u, parent] = q.front();
        q.pop();
        trace("enter", u, "Take " + to_string(u));
        order.push_back(u);
        for (const Edge& e : g.adj[u]) {
            if (e.to == parent) continue;
            q.push({e.to, u});
            trace("discover", e.to, "Queue " + to_string(e.to), e.id);
        }
        trace("finish", u, "Finish " + to_string(u));
    }
    printValues("Order", order);
}
