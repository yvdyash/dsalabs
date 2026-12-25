n = int(input())
a = list(map(int, input().split()))

missing = n
for i, x in enumerate(a):
    missing ^= i ^ x
print(missing)
