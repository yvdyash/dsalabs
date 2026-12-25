#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> x, y, order;

int solve(int d) {
    if (d == n) return 0;
    int best = INT_MAX;
    for (int i = d; i < n; i++) {
        swap(order[d], order[i]);
        int j = order[d];
        int cost = abs(x[d] - y[j]);
        best = min(best, cost + solve(d + 1));
        swap(order[d], order[i]);
    }
    return best;
}

int main() {
    cin >> n;
    x.resize(n);
    y.resize(n);
    order.resize(n);
    for (int i = 0; i < n; i++) cin >> x[i];
    int m;
    cin >> m;
    if (m != n) return 0;
    for (int i = 0; i < n; i++) cin >> y[i];
    iota(order.begin(), order.end(), 0);
    cout << solve(0);
}
