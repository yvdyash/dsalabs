#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    stack<int> bars;
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        // At the end, close every rectangle still open.
        while (!bars.empty() && (i == n || a[bars.top()] >= a[i])) {
            long long height = a[bars.top()];
            bars.pop();
            int left = bars.empty() ? 0 : bars.top() + 1;
            best = max(best, height * (i - left));
        }
        if (i < n) bars.push(i);
    }
    cout << best;
}
