def factorial(n, memo):
    if n == 0:
        return 1
    if memo[n] is not None:
        return memo[n]
    memo[n] = n * factorial(n - 1, memo)
    return memo[n]


n = int(input())
if not 0 <= n <= 20:
    raise ValueError("n must be 0–20")

memo = [None] * (n + 1)
print(factorial(n, memo))
