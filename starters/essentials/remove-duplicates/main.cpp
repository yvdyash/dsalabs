#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    int write = 0;
    for (int x : a) {
        if (write == 0 || x != a[write - 1]) a[write++] = x;
    }
    cout << write << endl;
    for (int i = 0; i < write; i++) cout << a[i] << " ";
}
