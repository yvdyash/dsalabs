def fib(n, memo):
    if n < 2:
        return n
    if memo[n] is not None:
        return memo[n]
    memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]


n = int(input())
if not 0 <= n <= 92:
    raise ValueError("n must be 0–92")

memo = [None] * (n + 1)
print(fib(n, memo))
