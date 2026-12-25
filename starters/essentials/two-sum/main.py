n = int(input())
a = list(map(int, input().split()))
target = int(input())

seen = {}
for i, x in enumerate(a):
    need = target - x
    if need in seen:
        print(seen[need], i)
        break
    seen.setdefault(x, i)
else:
    print(-1)
