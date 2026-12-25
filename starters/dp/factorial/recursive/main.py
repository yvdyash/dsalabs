def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)


n = int(input())
if not 0 <= n <= 20:
    raise ValueError("n must be 0–20")

print(factorial(n))
