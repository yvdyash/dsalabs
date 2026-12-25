#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    int m;
    cin >> m;
    vector<int> b(m), out;
    for (int &x : b) cin >> x;
    int i = 0, j = 0;
    while (i < n || j < m) {
        if (j == m || (i < n && a[i] <= b[j])) out.push_back(a[i++]);
        else out.push_back(b[j++]);
    }
    for (int x : out) cout << x << " ";
}
