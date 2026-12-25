#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> x, y, order;

int distanceTo(int i, int j) {
    return abs(x[i] - x[j]) + abs(y[i] - y[j]);
}

int solve(int d, int last) {
    if (d == n) return distanceTo(last, n);
    int best = INT_MAX;
    for (int i = d; i < n; i++) {
        swap(order[d], order[i]);
        int j = order[d];
        int cost = distanceTo(last, j);
        best = min(best, cost + solve(d + 1, j));
        swap(order[d], order[i]);
    }
    return best;
}

int main() {
    cin >> n;
    x.resize(n + 1);
    y.resize(n + 1);
    order.resize(n);
    for (int i = 0; i < n; i++) cin >> x[i];
    int m;
    cin >> m;
    if (m != n) return 0;
    for (int i = 0; i < n; i++) cin >> y[i];
    iota(order.begin(), order.end(), 0);
    cout << solve(0, n);
}
