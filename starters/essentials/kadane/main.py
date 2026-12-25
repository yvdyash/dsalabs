n = int(input())
a = list(map(int, input().split()))

ending = best = a[0]
for i in range(1, n):
    ending = max(a[i], ending + a[i])
    best = max(best, ending)
print(best)
