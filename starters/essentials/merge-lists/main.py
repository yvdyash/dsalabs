n = int(input())
a = list(map(int, input().split()))

m = int(input())
b = list(map(int, input().split()))
i = j = 0
out = []
while i < n or j < m:
    if j == m or (i < n and a[i] <= b[j]):
        out.append(a[i])
        i += 1
    else:
        out.append(b[j])
        j += 1
print(*out)
