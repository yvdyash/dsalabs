#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    long long ending = a[0], best = ending;
    for (int i = 1; i < n; i++) {
        ending = max((long long)a[i], ending + a[i]);
        best = max(best, ending);
    }
    cout << best;
}
