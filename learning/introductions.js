export const introductions = {
  arrays: `<h2>Find the first ticket marked 4</h2>
    <p>A <strong>data structure</strong> organizes information. Our array keeps tickets in arrival order. An <strong>algorithm</strong> is a precise set of steps for answering a question about them. Try covering the value row and revealing one ticket at a time.</p>
    <table aria-label="Seven tickets in arrival order"><tbody>
      <tr><th scope="row">Index</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
      <tr><th scope="row">Value</th><td>8</td><td>3</td><td>6</td><td>1</td><td>9</td><td>4</td><td>2</td></tr>
    </tbody></table>
    <p>Stop at the first 4. It took six checks, but its address is <strong>index 5</strong> because numbering starts at zero. Index 4 holds 9. If you need the largest ticket instead, can you safely stop at the first 9 without knowing the remaining values?</p>
    <a href="#algorithms/linear">Step through the search →</a>`,
  searching: `<h2>What does one comparison tell you?</h2>
    <p>Look for 4 in [8, 3, 6, 1, 9, 4, 2]. The middle ticket is 1. You cannot discard the left side just because 1 is small. The 8 on that side already shows that positions tell you little about values.</p>
    <p>Arrange the same tickets as [1, 2, 3, 4, 6, 8, 9]. Now look for 8. The middle 4 rules out all four tickets up to and including it. That guarantee is what makes binary search work. Sorting takes effort and changes positions, so consider whether you will reuse the order for many searches.</p>
    <a href="#algorithms/binary">Try eliminating half the candidates →</a>`,
  recursion: `<h2>What does a paused call remember?</h2>
    <p>To add [2, 3, 4], keep the first number and ask the same question about the rest. Each call waits for one answer. An empty list sums to 0, so eventually a call can return immediately.</p>
    <pre>sum([2, 3, 4]) waits for 2 + sum([3, 4])
  sum([3, 4]) waits for 3 + sum([4])
    sum([4]) waits for 4 + sum([])
      sum([]) returns 0</pre>
    <p>Read back up. The waiting calls return 4, then 7, then 9. This is one chain. If each item can instead be taken or skipped, each call creates two smaller questions. Three items then give 2 × 2 × 2 = 8 choices, including taking nothing.</p>
    <a href="#algorithms/subsets">Follow the take and skip choices →</a>`,
};
