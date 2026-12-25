#include <iostream>

long long fib(int n) {
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int n;
    if (!(std::cin >> n) || n < 0 || n > 30) return 1;
    std::cout << fib(n) << '\n';
}
