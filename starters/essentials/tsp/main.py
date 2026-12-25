n = int(input())
x = list(map(int, input().split()))
m = int(input())
y = list(map(int, input().split()))
order = list(range(n))

# Index n represents the depot.
x.append(0)
y.append(0)

def distance(i, j):
    return abs(x[i] - x[j]) + abs(y[i] - y[j])

def solve(d, last):
    if d == n:
        return distance(last, n)
    best = float("inf")
    for i in range(d, n):
        order[d], order[i] = order[i], order[d]
        j = order[d]
        cost = distance(last, j)
        best = min(best, cost + solve(d + 1, j))
        order[d], order[i] = order[i], order[d]
    return best

print(solve(0, n))
