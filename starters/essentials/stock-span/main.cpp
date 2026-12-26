#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    stack<int> days;
    for (int i = 0; i < n; i++) {
        while (!days.empty() && a[days.top()] <= a[i]) days.pop();
        int barrier = days.empty() ? -1 : days.top();
        cout << i - barrier << ' ';
        days.push(i);
    }
}
