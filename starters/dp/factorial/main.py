n = int(input())
if not 0 <= n <= 20:
    raise ValueError("n must be 0–20")

fact = [1] * (n + 1)
for i in range(1, n + 1):
    fact[i] = i * fact[i - 1]
print(fact[n])
