#include <iostream>

long long ways(int n) {
    if (n < 2) return 1;
    return ways(n - 1) + ways(n - 2);
}

int main() {
    int n;
    if (!(std::cin >> n) || n < 0 || n > 30) return 1;
    std::cout << ways(n) << '\n';
}
