n = int(input())
a = list(map(int, input().split()))

waiting = []
answer = [-1] * n
for i, x in enumerate(a):
    while waiting and a[waiting[-1]] < x:
        answer[waiting.pop()] = i
    waiting.append(i)
print(*answer)
