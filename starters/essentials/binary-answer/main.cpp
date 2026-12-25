#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    int limit;
    cin >> limit;

    long long low = *max_element(a.begin(), a.end());
    long long high = accumulate(a.begin(), a.end(), 0LL);
    while (low < high) {
        long long capacity = low + (high - low) / 2;
        long long load = 0;
        int days = 1;
        for (int x : a) {
            if (load + x > capacity) {
                days++;
                load = 0;
            }
            load += x;
        }
        if (days <= limit) high = capacity;
        else low = capacity + 1;
    }
    cout << low;
}
