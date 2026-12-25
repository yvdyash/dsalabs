#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    int budget;
    cin >> budget;

    int left = 0, best = 0;
    long long sum = 0;
    for (int right = 0; right < n; right++) {
        sum += a[right];
        while (sum > budget) sum -= a[left++];
        best = max(best, right - left + 1);
    }
    cout << best;
}
