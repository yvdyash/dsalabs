n = int(input())
a = list(map(int, input().split()))

write = 0
for x in a:
    if write == 0 or x != a[write - 1]:
        a[write] = x
        write += 1
print(write)
for i in range(write):
    print(a[i], end=" ")
print()
