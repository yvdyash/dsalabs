n = int(input())
a = list(map(int, input().split()))

left, right = map(int, input().split())
prefix = [0]
for x in a:
    prefix.append(prefix[-1] + x)
print(prefix[right + 1] - prefix[left])
