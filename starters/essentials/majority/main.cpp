#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    int candidate = 0, balance = 0;
    for (int x : a) {
        if (!balance) candidate = x;
        balance += x == candidate ? 1 : -1;
    }
    if (balance && count(a.begin(), a.end(), candidate) > n/2)
        cout << candidate;
    else cout << "NONE";
}
