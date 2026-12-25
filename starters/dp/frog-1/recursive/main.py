def cost(i, height):
    if i == 0:
        return 0
    best = cost(i - 1, height) + abs(height[i] - height[i - 1])
    if i >= 2:
        two = cost(i - 2, height) + abs(height[i] - height[i - 2])
        best = min(best, two)
    return best


n = int(input())
height = list(map(int, input().split()))
if not 2 <= n <= 25 or len(height) != n:
    raise ValueError("Enter n (2–25) followed by exactly n heights.")

print(cost(n - 1, height))
