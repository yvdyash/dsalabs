n = int(input())
a = list(map(int, input().split()))

stack = []
best = 0
for i in range(n + 1):
    # At the end, close every rectangle still open.
    while stack and (i == n or a[stack[-1]] >= a[i]):
        height = a[stack.pop()]
        left = stack[-1] + 1 if stack else 0
        best = max(best, height * (i - left))
    if i < n:
        stack.append(i)
print(best)
