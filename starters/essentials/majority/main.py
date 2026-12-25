n = int(input())
a = list(map(int, input().split()))

balance = 0
for x in a:
    if balance == 0:
        candidate = x
    balance += 1 if x == candidate else -1
print(candidate if balance and a.count(candidate) > n // 2 else "NONE")
