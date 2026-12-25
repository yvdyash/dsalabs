n = int(input())
a = list(map(int, input().split()))
limit = int(input())

low, high = max(a), sum(a)
while low < high:
    capacity = (low + high) // 2
    days, load = 1, 0
    for x in a:
        if load + x > capacity:
            days += 1
            load = 0
        load += x
    if days <= limit:
        high = capacity
    else:
        low = capacity + 1
print(low)
