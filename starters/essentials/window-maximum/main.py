from collections import deque

n = int(input())
a = list(map(int, input().split()))
k = int(input())

q = deque()
for i, x in enumerate(a):
    if q and q[0] <= i - k:
        q.popleft()
    while q and a[q[-1]] <= x:
        q.pop()
    q.append(i)
    if i >= k - 1:
        print(a[q[0]], end=" ")
print()
