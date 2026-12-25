n = int(input())
a = list(map(int, input().split()))
target = int(input())

left, right = 0, n - 1
while left < right:
    total = a[left] + a[right]
    if total == target:
        print(left, right)
        break
    if total < target:
        left += 1
    else:
        right -= 1
else:
    print(-1)
