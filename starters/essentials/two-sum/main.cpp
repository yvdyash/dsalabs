#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    int target;
    cin >> target;

    unordered_map<long long, int> seen;
    for (int i = 0; i < n; i++) {
        long long need = (long long)target - a[i];
        if (seen.count(need)) {
            cout << seen[need] << " " << i;
            return 0;
        }
        seen.emplace(a[i], i);
    }
    cout << -1;
}
