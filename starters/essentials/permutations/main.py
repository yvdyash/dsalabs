n = int(input())
a = list(map(int, input().split()))

def visit(d):
    if d == n:
        print(*a)
        return
    for i in range(d, n):
        a[d], a[i] = a[i], a[d]
        visit(d + 1)
        a[d], a[i] = a[i], a[d]  # restore before the next choice

visit(0)
