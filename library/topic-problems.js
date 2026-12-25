export const topicProblems = {
  factorial: [
    [
      "Five finalists all receive distinct ranks. How many final standings are possible?",
      "Read the number of finalists and print the number of possible rankings.",
      "5",
      "120",
      "Choose one of five for first place. Each choice leaves four people to rank. Repeat for 5 × 4 × 3 × 2 × 1 possibilities.",
    ],
    [
      "Each of four students must take a different one of four labeled seats. How many arrangements exist?",
      "Read the seat count. Print the number of assignments.",
      "4",
      "24",
      "The first student has four choices. The remaining task is the same with one fewer seat and student. With nobody left there is one empty assignment.",
    ],
  ],
  fibonacci: [
    [
      "A strip of length n can be covered with tiles of length one or two. How many exact coverings exist?",
      "Read the length and print the count.",
      "5",
      "8",
      "A final short tile leaves length 4. A long one leaves length 3. The counts are 5 and 3. With one empty covering at length zero this sequence equals F(n + 1).",
    ],
    [
      "How many strings of four bits have no consecutive ones?",
      "Read the length. Print the number of valid strings.",
      "4",
      "8",
      "A final zero can follow any valid shorter string. A final one must follow a zero, so remove the suffix 01. Starting with 1 empty string and 2 single-bit strings gives 3, 5, 8.",
    ],
  ],
  stairs: [
    [
      "A robot advances one or two squares per command. How many scripts finish exactly three squares ahead?",
      "Read the distance and print the count.",
      "3",
      "3",
      "The scripts are 111, 12 and 21. Group by the last command to avoid counting the same script twice.",
    ],
    [
      "A courier can travel one or two blocks per move. Block two is closed. Count routes to block five.",
      "Read destination and closed block.",
      "5 2",
      "2",
      "Give the closed block zero ways. The counts from block 0 to 5 become 1, 1, 0, 1, 1, 2. The last-move rule otherwise stays unchanged.",
    ],
  ],
  "frog-1": [
    [
      "An audio engineer plays the first and last samples and may skip at most one consecutive sample. Minimize total absolute volume changes.",
      "Read samples and print the minimum cost.",
      "10 30 15 20",
      "10",
      "Play 10, 15, 20 for a cost of 5 + 5. To land on each sample, consider the total cost from either of the previous two.",
    ],
    [
      "A drone visits rooftops in order, moving ahead one or two roofs at a time. Minimize the total change of altitude.",
      "Read heights and print the minimum cost from first to last.",
      "4 9 5 10 4",
      "2",
      "Fly 4 to 5 to 4. Each edge costs an absolute difference. Remember the cheapest way to arrive at each earlier roof.",
    ],
  ],
  modular: [
    [
      "A tournament stores twice the number of matches modulo 7. Its stored value is 3. Recover the match count modulo 7.",
      "Read the multiplier, stored value and modulus. Print the unique residue.",
      "2 3 7",
      "5",
      "The inverse of 2 is 4 because 2 × 4 leaves 1 modulo 7. Multiply 3 by 4 and reduce 12 modulo 7 to get 5.",
    ],
    [
      "A counter advances four positions at a time around a ten-position dial. Starting at zero, can it ever display 3?",
      "Read the step, target and dial size. Print YES or NO.",
      "4 3 10",
      "NO",
      "The gcd of 4 and 10 is 2. Every reachable position is even. Since 2 does not divide 3, the congruence has no solution.",
    ],
  ],
  games: [
    [
      "Two players alternately erase one or three symbols. Taking the last wins. Who can force a win with six symbols?",
      "Read the initial length. Print FIRST or SECOND.",
      "6",
      "SECOND",
      "Every move changes parity. Zero loses, each odd length can reach an even one and every move from an even length leaves an odd one.",
    ],
    [
      "Players take one or two tiles. Find a winning first move with seven tiles, or print 0 if none exists.",
      "Read the pile size. Print the number of tiles to take.",
      "7",
      "1",
      "Removing one leaves six. The losing positions are 0, 3 and 6 because both moves from each positive multiple of three lead to winning states.",
    ],
  ],
};
