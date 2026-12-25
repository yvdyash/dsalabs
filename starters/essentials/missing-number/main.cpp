#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    int missing = n;
    for (int i = 0; i < n; i++) missing ^= i ^ a[i];
    cout << missing;
}
