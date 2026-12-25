n = int(input())
a = list(map(int, input().split()))
for i in range(n):
    j = i
    while j > 0 and a[j] < a[j - 1]:
        a[j], a[j - 1] = a[j - 1], a[j]
        j -= 1

while True:
    print(*a)
    i = n - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    if i < 0:
        break
    j = n - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
    left, right = i + 1, n - 1
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1
