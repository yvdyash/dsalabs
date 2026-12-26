n = int(input())
a = list(map(int, input().split()))

stack = []
for i, x in enumerate(a):
    while stack and a[stack[-1]] <= x:
        stack.pop()
    barrier = stack[-1] if stack else -1
    print(i - barrier, end=" ")
    stack.append(i)
print()
