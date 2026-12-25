def cost(i, height, memo):
    if i == 0:
        return 0
    if memo[i] is not None:
        return memo[i]
    best = cost(i - 1, height, memo) + abs(height[i] - height[i - 1])
    if i >= 2:
        two = cost(i - 2, height, memo) + abs(height[i] - height[i - 2])
        best = min(best, two)
    memo[i] = best
    return memo[i]


n = int(input())
height = list(map(int, input().split()))
if not 2 <= n <= 500 or len(height) != n:
    raise ValueError("Enter n (2–500) followed by exactly n heights.")

memo = [None] * n
print(cost(n - 1, height, memo))
