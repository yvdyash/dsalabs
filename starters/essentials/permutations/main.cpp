#include <bits/stdc++.h>
using namespace std;

void visit(vector<int>& a, int d) {
    if (d == a.size()) {
        for (int x : a) cout << x << " ";
        cout << "\n";
        return;
    }
    for (int i = d; i < a.size(); i++) {
        swap(a[d], a[i]);
        visit(a, d + 1);
        swap(a[d], a[i]);  // undo
    }
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    visit(a, 0);
}
