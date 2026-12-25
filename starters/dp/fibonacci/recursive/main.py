def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)


n = int(input())
if not 0 <= n <= 30:
    raise ValueError("n must be 0–30")

print(fib(n))
