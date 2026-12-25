#include <iostream>
#include <vector>

long long factorial(int n, std::vector<long long>& memo) {
    if (n == 0) return 1;
    if (memo[n] != -1) return memo[n];
    return memo[n] = n * factorial(n - 1, memo);
}

int main() {
    int n;
    if (!(std::cin >> n) || n < 0 || n > 20) return 1;
    std::vector<long long> memo(n + 1, -1);
    std::cout << factorial(n, memo) << '\n';
}
