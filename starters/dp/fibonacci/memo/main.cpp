#include <iostream>
#include <vector>

long long fib(int n, std::vector<long long>& memo) {
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
}

int main() {
    int n;
    if (!(std::cin >> n) || n < 0 || n > 92) return 1;
    std::vector<long long> memo(n + 1, -1);
    std::cout << fib(n, memo) << '\n';
}
