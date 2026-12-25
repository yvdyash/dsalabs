n = int(input())
a = list(map(int, input().split()))
budget = int(input())

left = total = best = 0
for right, cost in enumerate(a):
    total += cost
    while total > budget:
        total -= a[left]
        left += 1
    best = max(best, right - left + 1)
print(best)
