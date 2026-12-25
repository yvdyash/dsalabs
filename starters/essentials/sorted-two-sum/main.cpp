#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    int target;
    cin >> target;

    int left = 0, right = n - 1;
    while (left < right) {
        long long sum = (long long)a[left] + a[right];
        if (sum == target) {
            cout << left << " " << right;
            return 0;
        }
        if (sum < target) left++;
        else right--;
    }
    cout << -1;
}
