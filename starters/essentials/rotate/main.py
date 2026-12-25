n = int(input())
a = list(map(int, input().split()))
k = int(input())

def reverse(left, right):
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1

k %= n
if k:
    reverse(0, n - 1)
    reverse(0, k - 1)
    reverse(k, n - 1)
print(*a)
