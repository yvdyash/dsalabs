#include <iostream>

long long factorial(int n) {
    if (n == 0) return 1;
    return n * factorial(n - 1);
}

int main() {
    int n;
    if (!(std::cin >> n) || n < 0 || n > 20) return 1;
    std::cout << factorial(n) << '\n';
}
