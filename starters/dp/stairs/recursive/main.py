def ways(n):
    if n < 2:
        return 1
    return ways(n - 1) + ways(n - 2)


n = int(input())
if not 0 <= n <= 30:
    raise ValueError("n must be 0–30")

print(ways(n))
