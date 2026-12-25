n = int(input())
x = list(map(int, input().split()))
m = int(input())
y = list(map(int, input().split()))
order = list(range(n))

def solve(d):
    if d == n:
        return 0
    best = float("inf")
    for i in range(d, n):
        order[d], order[i] = order[i], order[d]
        j = order[d]
        cost = abs(x[d] - y[j])
        best = min(best, cost + solve(d + 1))
        order[d], order[i] = order[i], order[d]
    return best

print(solve(0))
