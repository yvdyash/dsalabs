n = int(input())
a = list(map(int, input().split()))
target = int(input())

left, right = 0, n
while left < right:
    mid = (left + right) // 2
    if a[mid] > target:
        right = mid
    else:
        left = mid + 1
print(left)
