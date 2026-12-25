def ways(n, memo):
    if n < 2:
        return 1
    if memo[n] is not None:
        return memo[n]
    memo[n] = ways(n - 1, memo) + ways(n - 2, memo)
    return memo[n]


n = int(input())
if not 0 <= n <= 45:
    raise ValueError("n must be 0–45")

memo = [None] * (n + 1)
print(ways(n, memo))
