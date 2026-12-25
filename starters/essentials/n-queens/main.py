n = int(input())
all_columns = (1 << n) - 1

def count(cols, left, right):
    if cols == all_columns:
        return 1
    free = all_columns & ~(cols | left | right)
    ways = 0
    while free:
        bit = free & -free  # take one safe square
        free ^= bit
        ways += count(cols | bit, (left | bit) << 1, (right | bit) >> 1)
    return ways

print(count(0, 0, 0))
