#include <bits/stdc++.h>
using namespace std;

int columns;

int countWays(int cols, int left, int right) {
    if (cols == columns) return 1;
    int freeSlots = columns & ~(cols | left | right);
    int ways = 0;
    while (freeSlots) {
        int bit = freeSlots & -freeSlots;
        freeSlots ^= bit;
        ways += countWays(cols | bit, (left | bit) << 1, (right | bit) >> 1);
    }
    return ways;
}

int main() {
    int n;
    cin >> n;
    if (n < 1 || n > 6) return 0;
    columns = (1 << n) - 1;
    cout << countWays(0, 0, 0);
}
