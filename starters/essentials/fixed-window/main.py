n = int(input())
a = list(map(int, input().split()))
k = int(input())

total = sum(a[i] for i in range(k))
best = total
for i in range(k, n):
    total -= a[i - k]
    total += a[i]
    best = max(best, total)
print(best)
