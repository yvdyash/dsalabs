const edges =
  "Read n and m, followed by m undirected edges. Vertices are numbered from 1.";
const weighted =
  "Read n and m, then m undirected edges with a cost after each endpoint pair.";
export const graphProblems = {
  dfs: [
    [
      "A technician starts at room 1. How many rooms can be inspected without crossing a locked door?",
      edges + " Each edge is unlocked. Print the number of reachable rooms.",
      "5 3\n1 2\n2 4\n3 5",
      "3",
      "Follow unlocked passages from 1 to 2 to 4. Backtrack when no new room remains. Rooms 3 and 5 are connected to each other but unreachable from 1.",
    ],
    [
      "A courier follows one-way links from depot 1. Can the courier reach depot n?",
      "Read n and m, then directed links. Print YES or NO.",
      "4 3\n1 2\n3 2\n3 4",
      "NO",
      "Following outgoing links reaches 2 and stops. Treating 3 → 2 as reversible would incorrectly create a route.",
    ],
  ],
  bfs: [
    [
      "A rumor crosses one friendship each minute. How soon can it reach person n from person 1?",
      edges + " Print minutes, or −1 if unreachable.",
      "5 5\n1 2\n2 3\n3 5\n1 4\n4 5",
      "2",
      "After one minute both 2 and 4 know the rumor. Person 5 first hears it from 4 during the second minute. Each queue layer adds one minute.",
    ],
    [
      "Two emergency stations start broadcasting at once. When does the last village hear the warning?",
      edges +
        " Last line lists the two stations. Print minutes or −1 if impossible.",
      "5 4\n1 2\n2 3\n3 4\n4 5\n1 5",
      "2",
      "Start both stations at distance zero. Villages 2 and 4 hear after one minute. Village 3 is the last after two minutes.",
    ],
  ],
  components: [
    [
      "How many new roads are needed to make all towns mutually reachable?",
      edges + " Print the minimum number of roads.",
      "6 3\n1 2\n2 3\n5 6",
      "2",
      "The groups are {1,2,3}, {4} and {5,6}. Each road joins at most two groups. Two roads suffice to connect three groups.",
    ],
    [
      "One interpreter is needed per group of people connected by mutual acquaintances. How many interpreters are needed?",
      edges + " Print the number of groups.",
      "4 2\n1 2\n2 3",
      "2",
      "A search from 1 covers the first three people. Person 4 has no acquaintance and forms a second group alone.",
    ],
  ],
  kahn: [
    [
      "Tasks depend on earlier tasks. Print any feasible build order or IMPOSSIBLE.",
      "Read n and m followed by m pairs u v meaning u must finish before v.",
      "4 3\n1 3\n2 3\n3 4",
      "1 2 3 4",
      "Tasks 1 and 2 have no prerequisites. Completing both unlocks 3, which then unlocks 4. The first two can also swap.",
    ],
    [
      "A recipe book allows recipes to require other recipes. Can all dishes be prepared from scratch?",
      "Read n and m and directed prerequisite pairs. Print YES or NO.",
      "3 3\n1 2\n2 3\n3 1",
      "NO",
      "Every recipe requires another. The initial queue is empty and three jobs remain. A cycle prevents any valid order.",
    ],
  ],
  bipartite: [
    [
      "Rivals must practice in different sessions. Are two sessions enough?",
      edges + " Each edge is a rivalry. Print YES or NO.",
      "3 3\n1 2\n2 3\n3 1",
      "NO",
      "Put 1 in the morning. Both neighbors must then attend in the evening. Their own rivalry creates a contradiction.",
    ],
    [
      "Connected switches must have opposite states. Print one valid bit per switch, or IMPOSSIBLE.",
      edges,
      "4 3\n1 2\n2 3\n3 4",
      "0 1 0 1",
      "Start with either state and propagate its opposite along every wire. Flipping the entire assignment is also valid.",
    ],
  ],
  zeroone: [
    [
      "Roads are free or require one coupon. Find the fewest coupons to travel from city 1 to city n.",
      weighted,
      "4 4\n1 4 1\n1 2 0\n2 3 0\n3 4 0",
      "0",
      "The direct road costs one coupon. The three-edge route is free. Place zero-cost improvements at the front of the deque.",
    ],
    [
      "How many one-way roads must be reversed to get from 1 to n?",
      "Read n and m then m directed roads. Print the minimum reversals.",
      "3 2\n1 2\n3 2",
      "1",
      "Give each original direction cost zero and its reverse cost one. Reaching 2 is free. Moving from 2 to 3 costs one reversal.",
    ],
  ],
  dijkstra: [
    [
      "A courier pays a different nonnegative toll on each road. Find the lowest total from 1 to n.",
      weighted,
      "3 3\n1 3 12\n1 2 4\n2 3 3",
      "7",
      "The first known route to 3 costs 12. Settling 2 reveals the cost 4 + 3. Finalize a vertex only when its best distance is removed from the priority queue.",
    ],
    [
      "How long until a signal from node 1 reaches every server? All links have positive delays.",
      weighted + " Print the last arrival time or −1.",
      "4 3\n1 2 3\n1 3 5\n2 4 4",
      "7",
      "Compute each earliest arrival from 1. The delays are 0, 3, 5 and 7. The largest of these shortest distances determines completion.",
    ],
  ],
  kruskal: [
    [
      "A district must connect all buildings by fiber at minimum total installation cost. What does it pay?",
      weighted,
      "3 3\n1 2 3\n2 3 4\n1 3 9",
      "7",
      "Take the cables costing 3 and 4. All buildings can now communicate. The expensive direct cable would only create a cycle.",
    ],
    [
      "A campus wants exactly two connected shuttle zones at minimum cost. Which total is enough?",
      weighted + " Print the minimum total cost.",
      "4 4\n1 2 1\n3 4 2\n2 3 8\n1 4 9",
      "3",
      "Start with four components. Add the two cheapest links that join different groups, stopping once two components remain.",
    ],
  ],
  floyd: [
    [
      "A city guide needs distances for many pairs of stations. Answer the listed queries.",
      weighted +
        " After the roads read one pair per query. Print one distance per line.",
      "3 3\n1 2 2\n2 3 3\n1 3 8\n1 3\n2 1",
      "5\n2",
      "Allowing station 2 as an intermediate lowers 1 to 3 from 8 to 5. The completed distance table answers both queries immediately.",
    ],
    [
      "Choose a town whose farthest emergency trip is as short as possible. Print the town number.",
      weighted,
      "3 2\n1 2 2\n2 3 4",
      "2",
      "The largest distances in rows 1, 2 and 3 are 6, 4 and 6. Town 2 minimizes the worst trip.",
    ],
  ],
};
