#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>

long long cost(int i, const std::vector<long long>& height) {
    if (i == 0) return 0;
    auto best = cost(i - 1, height) + std::abs(height[i] - height[i - 1]);
    if (i >= 2) {
        auto two = cost(i - 2, height) + std::abs(height[i] - height[i - 2]);
        best = std::min(best, two);
    }
    return best;
}

int main() {
    int n;
    if (!(std::cin >> n) || n < 2 || n > 25) return 1;
    std::vector<long long> height(n);
    for (auto& h : height)
        if (!(std::cin >> h)) return 1;
    std::cout << cost(n - 1, height) << '\n';
}
