#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>

long long cost(int i, const std::vector<long long>& height, std::vector<long long>& memo) {
    if (i == 0) return 0;
    if (memo[i] != -1) return memo[i];
    auto best = cost(i - 1, height, memo) + std::abs(height[i] - height[i - 1]);
    if (i >= 2) {
        auto two = cost(i - 2, height, memo) + std::abs(height[i] - height[i - 2]);
        best = std::min(best, two);
    }
    return memo[i] = best;
}

int main() {
    int n;
    if (!(std::cin >> n) || n < 2 || n > 500) return 1;
    std::vector<long long> height(n);
    for (auto& h : height)
        if (!(std::cin >> h)) return 1;
    std::vector<long long> memo(n, -1);
    std::cout << cost(n - 1, height, memo) << '\n';
}
