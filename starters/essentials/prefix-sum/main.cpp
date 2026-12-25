#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    int left, right;
    cin >> left >> right;
    vector<long long> prefix(n + 1);
    for (int i = 0; i < n; i++) prefix[i+1] = prefix[i] + a[i];
    cout << prefix[right + 1] - prefix[left];
}
