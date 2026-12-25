#include <iostream>
#include <vector>

long long ways(int n, std::vector<long long>& memo) {
    if (n < 2) return 1;
    if (memo[n] != -1) return memo[n];
    return memo[n] = ways(n - 1, memo) + ways(n - 2, memo);
}

int main() {
    int n;
    if (!(std::cin >> n) || n < 0 || n > 45) return 1;
    std::vector<long long> memo(n + 1, -1);
    std::cout << ways(n, memo) << '\n';
}
