#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    stack<int> waiting;
    vector<int> answer(n, -1);
    for (int i = 0; i < n; i++) {
        while (!waiting.empty() && a[waiting.top()] < a[i]) {
            answer[waiting.top()] = i;
            waiting.pop();
        }
        waiting.push(i);
    }
    for (int x : answer) cout << x << ' ';
}
