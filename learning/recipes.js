// Pseudocode uses zero-based indices. Each illustration has fixed values.
const recipes = {
  linear: [
    "Imagine looking for the first 4 on seven tickets laid out as 8, 3, 6, 1, 9, 4, 2. Seeing 8 tells you nothing about later tickets. After five misses the next ticket matches. You checked six tickets, but its index is 5.",
    `for i from 0 through n − 1:
    if a[i] equals target: return i
return −1`,
    "Return −1 only after the loop. Returning it after seeing 8 would end the whole search on the first miss.",
  ],
  maximum: [
    "Imagine a weather station sending temperatures one at a time. Sorting requires collecting them first. With readings [−5, −2, −8, −2], the record starts at −5, rises to −2, then stays there. If you also want the first day that reached the maximum, update the day only on a strict improvement.",
    `best = a[0]
for each remaining value x:
    best = max(best, x)
return best`,
    "This version requires a nonempty list. Decide how your problem handles an empty input before reading the first value.",
  ],
  binary: [
    "What if 10 is missing from [2, 4, 7, 7, 11, 16, 23]? The middle 7 is too small, leaving [4, 7). The next probe finds 16, leaving [4, 5). Index 4 holds 11, also too large. The range is now [4, 4). It has length zero, so the search has proved absence in three probes.",
    `left = 0, right = n
while left < right:
    mid = floor((left + right) / 2)
    if a[mid] equals target: return mid
    if a[mid] < target: left = mid + 1
    else: right = mid
return −1`,
    "The middle index has already failed. Setting left to mid can repeat the same one-element range forever. A search for 7 may return either copy.",
  ],
  "lower-bound": [
    "For [2, 4, 7, 7, 11, 16, 23], the middle 7 at index 3 qualifies, but an earlier 7 might exist. Keep 3 as the right boundary. Index 1 is too small. Index 2 qualifies. The boundaries meet at 2.",
    `left = 0, right = n
while left < right:
    mid = floor((left + right) / 2)
    if a[mid] < target: left = mid + 1
    else: right = mid
return left`,
    "A threshold of 8 returns index 4, even though 8 is absent. For an exact match check that the index is below n before reading and comparing the value.",
  ],
  selection: [
    "If you had to hand out the smallest card first, which would you pick from [8, 3, 6, 1]? The best candidate changes from 8 to 3 to 1. Wait until the scan ends to swap 1 with 8. Only [3, 6, 8] remains to sort.",
    `for i from 0 through n − 2:
    smallest = i
    for j from i + 1 through n − 1:
        if a[j] < a[smallest]: smallest = j
    swap a[i] and a[smallest]`,
    "Remember the position of the smallest card so you know where to put the displaced card. Even an already sorted list needs every comparison in this version.",
  ],
  insertion: [
    "Your hand starts with 8. Slide 3 before it to get [3, 8]. The next card, 6, crosses 8 and stops at 3. The first three cards now read [3, 6, 8]. No search through the untouched cards was needed.",
    `for i from 1 through n − 1:
    j = i
    while j > 0 and a[j − 1] > a[j]:
        swap a[j − 1] and a[j]
        j = j − 1`,
    "Check the boundary before reading the previous card. Use a strict comparison so equal cards never cross each other.",
  ],
  merge: [
    "Finding the smallest remaining item repeatedly scans the same data. Instead, pair the singletons in [8, 3, 6, 1] to get [3, 8] and [1, 6]. Take 1, then 3, then 6. Copy the remaining 8. Each pass doubles the length you know how to sort.",
    `width = 1
while width < n:
    for each adjacent pair of runs of width:
        take the smaller front into a buffer until one runs out
        append the other run’s leftovers
        copy the buffer back over the pair
    width = 2 × width`,
    "The final pair can be short. Leave an unpaired run intact for the next pass. On a tie, taking from the left first preserves the order of equal items.",
  ],
  inversions: [
    "Compare [3, 5] with [1, 4]. Taking 1 before 3 counts both (3, 1) and (5, 1), since 5 is also larger. Taking 3 adds nothing. Taking 4 before 5 adds one. The total for [3, 5, 1, 4] is three.",
    `start total at 0 before sorting
during each merge, while both runs have items:
    if left front ≤ right front: take left
    else:
        add number of remaining left items to total
        take right
copy any leftovers as usual`,
    "An equal pair contributes zero. Take the left copy on a tie. Every reversed pair is counted once, at the merge that first brings its two positions together.",
  ],
  trial: [
    "A prime is an integer above 1 with only 1 and itself as positive divisors. For 9, try 2 and then 3. The second check finds 3 × 3. For 7, only 2 needs testing because 3 × 3 exceeds 7.",
    `isPrime(x):
    if x < 2: return false
    d = 2
    while d × d ≤ x:
        if x % d equals 0: return false
        d = d + 1
    return true`,
    "Run this test for each input. Starting at 1 would reject every prime. When fixed-width multiplication might overflow, compare d with floor(x / d) instead.",
  ],
  divisors: [
    "For 8, trying 1 gives the pair (1, 8) and trying 2 gives (2, 4). These four divisors cover both sides of the square root. For 9, the pairs are (1, 9) and (3, 3), so only three distinct numbers count.",
    `for x from 1 through n:
    count = 0
    for d from 1 through floor(√x):
        if x % d equals 0:
            add 1 if d × d equals x, otherwise 2
    report count`,
    "Reset the count for each x. For x = 1 the only pair is (1, 1), so the answer is one.",
  ],
  triples: [
    "For [2, 4, 1, 6, 8], the first pair 2 and 4 needs a 9. None follows. A later pair 1 and 6 needs 8, which is available. Together they make 15. Checking the reverse order would ask the same question twice.",
    `for i from 0 through n − 3:
    for j from i + 1 through n − 2:
        for k from j + 1 through n − 1:
            if a[i] + a[j] + a[k] equals target:
                return (i, j, k)
return no match`,
    "With fewer than three items no triple exists. Increasing indices prevent reusing one position even if several positions have the same value.",
  ],
  subsets: [
    "With prices [2, 3, 5, 7] and budget 10, skipping 2 still allows 3 + 7. Taking 2 also works via 2 + 3 + 5. The first successful branch answers the yes-or-no question.",
    `possible(i, sum):
    if i equals n: return sum equals target
    return possible(i + 1, sum)
        OR possible(i + 1, sum + a[i])
start with possible(0, 0)`,
    "Both calls advance the index. Reusing i would let you spend the same item again. A sum above the target may still come down if negative values are allowed.",
  ],
  count: [
    "With [2, 3, 5, 7], the ways to make 10 split into those skipping 2 (3 + 7) and those taking 2 (2 + 3 + 5). These groups cannot overlap, so their counts add to 2.",
    `ways(i, sum):
    if i equals n:
        return 1 if sum equals target else 0
    return ways(i + 1, sum)
         + ways(i + 1, sum + a[i])
start with ways(0, 0)`,
    "Returning after the first match loses the other group. Count choices of positions. Two equal prices at different positions can give two different selections.",
  ],
};

export function recipe(id) {
  const [example, code, tip] = recipes[id];
  const block = document.createElement("section");
  block.className = "study-example";
  block.innerHTML = `<h2>Work it out by hand</h2><p>${example}</p>
    <strong>Pseudocode</strong> · Read these steps from top to bottom. Indentation groups steps together. <code>n</code> is the input size. In a list, <code>a[i]</code> means the item at index i. A return ends the current call and gives its result back.
    <pre></pre><p><strong>Watch for this.</strong> ${tip}</p>`;
  block.querySelector("pre").textContent = code;
  return block;
}
