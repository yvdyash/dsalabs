export const lessons = {
  preorder: {
    summary:
      "Process each vertex as soon as you enter it. This puts every parent before its descendants and keeps each whole branch together in the output.",
    question:
      "How can a folder list keep every nested folder next to its parent’s section?",
    idea: "Scanning labels in numerical order separates folders from their contents. Instead write the current folder, then completely explore each child in edge-input order. Each call remembers the next child it must visit when a deeper call returns.",
    example:
      "Start at 1, write 1, then enter 2 and write 2. Finish both 4 and 5 before moving to 3. The result is 1 2 4 5 3 6 7. The three vertices belonging to 2 occupy consecutive positions 1 through 3 in the zero-based output.",
    proof:
      "A leaf writes just itself. If each child writes its whole subtree consecutively, the parent writes one vertex followed by those disjoint blocks. No outside vertex can enter the list until the parent returns. This is why a subtree can become one array interval.",
    pitfall:
      "Reversing the edge input can change sibling order. With an explicit stack, push children in reverse order to match the recursive run. Try changing the root to 2 and predict the first four entries.",
    practice: [
      [
        "List a folder before listing any of its contents.",
        "Read n m, m parent–child links and the root. Respect input order.",
        "4 3\n1 2\n1 3\n2 4\n1",
        "1 2 4 3",
        "Write 1 and then finish the entire folder 2, including 4, before opening 3.",
      ],
      [
        "A service assigns consecutive badge numbers as it first visits managers and their teams. Which numbers belong to team 2?",
        "Read n m, edges, then root and team. Number badges from 1. Print the first and last badge including the manager.",
        "5 4\n1 2\n1 3\n2 4\n2 5\n1 2",
        "2 4",
        "The order is 1, 2, 4, 5, 3. Team 2 occupies the consecutive badges 2, 3 and 4.",
      ],
    ],
  },
  postorder: {
    summary:
      "Wait until every child has finished before processing its parent. Use this order when a parent needs information computed lower in the tree.",
    question: "When is it safe to remove a folder that must be empty first?",
    idea: "A parent visited first still has unfinished children. Pause the parent call, visit each child and write the parent only when the call returns. A leaf can be written immediately. Watch the difference between the current call stack and the output.",
    example:
      "The stack first holds 1, 2 and 4 while the output is empty. Finish 4 and 5, then output 2. Repeat under 3. The list becomes 4 5 2 6 7 3 1. Compare it with preorder on the same input.",
    proof:
      "Every descendant lies inside one child branch. Each branch finishes before its caller resumes, so all descendants precede their parent. The last output is always the root. This property lets us combine child totals without revisiting their subtrees.",
    pitfall:
      "Simply reversing preorder reverses sibling order too. If the task specifies left-to-right ties, print on return. For an iterative solution keep an enter or exit flag with each pending vertex.",
    practice: [
      [
        "Delete nested folders in input order, removing a folder only after its contents.",
        "Read n m, edges and root. Print removal order.",
        "4 3\n1 2\n1 3\n2 4\n1",
        "4 2 3 1",
        "Remove 4 to empty 2. After 2 and 3 are gone, remove 1.",
      ],
      [
        "A factory must assemble every component before its containing machine. Which item finishes second?",
        "Read n m, edges and root. Visit children in input order. Print the second completed label.",
        "5 4\n1 2\n1 3\n3 4\n3 5\n1",
        "4",
        "The completion sequence is 2, 4, 5, 3, 1. Entering 3 only starts its work.",
      ],
    ],
  },
  levelorder: {
    summary:
      "Use a queue to process vertices in increasing distance from the root. This models waves of messages when crossing each edge takes one unit of time.",
    question: "A message crosses one link per minute. Who hears it first?",
    idea: "A depth-first walk can reach a grandchild before the root’s second child. Use a first-in, first-out queue instead. Take one vertex from the front and append all its children at the back. The front is always the earliest remaining arrival.",
    example:
      "After processing 1 the queue is [2, 3]. Processing 2 leaves [3, 4, 5]. Vertex 3 still comes before 4 and 5. The resulting order is 1 2 3 4 5 6 7, grouped into levels of sizes 1, 2 and 4.",
    proof:
      "While processing distance d, the only new entries have distance d + 1. They appear behind the remaining distance-d vertices. The tree has exactly one path from the root to each vertex, so no alternate route can arrive sooner.",
    pitfall:
      "On a general graph, mark vertices when adding them to the queue. Skipping just the parent works only on a tree. Try the star preset and compare the maximum queue length with the chain.",
    practice: [
      [
        "Broadcast a warning. Which stations receive it exactly two minutes after the start?",
        "Read n m, links and source. Each link takes one minute. Print labels in discovery order.",
        "5 4\n1 2\n1 3\n2 4\n3 5\n1",
        "4 5",
        "Stations 2 and 3 receive it after one minute. Their children receive it a minute later.",
      ],
      [
        "Find the busiest wave in a simultaneous relay.",
        "Read n m, links and source. Count the source as wave zero. Print the largest wave size.",
        "5 4\n1 2\n1 3\n1 4\n4 5\n1",
        "3",
        "The waves contain 1, 3 and 1 stations respectively. Count vertices of each depth.",
      ],
    ],
  },
  depths: {
    summary:
      "Orient the tree from a chosen root. Record who led to each vertex and how many edges it took to reach it. These two arrays are the starting point for ancestor and distance queries.",
    question: "How can every employee find their manager and level?",
    idea: "An undirected edge tells you that two people are connected. Choosing a root tells you which is closer to the top. Give the root depth zero and parent −1. When u first enters a child v, set parent[v] = u and depth[v] = depth[u] + 1.",
    example:
      "The path 1 → 2 → 5 has two edges. Vertex 5 has parent 2 and depth 2. Read the depth array by vertex label as 0 1 1 2 2 2 2. Change the root to 5. Then 2 is one edge away and 1 becomes its child.",
    proof:
      "The unique path to a child consists of the unique path to its parent followed by one edge. It cannot have a second parent on another route because that would form a cycle. Induction from the root gives all depths.",
    pitfall:
      "Depth counts edges. The root is at depth zero even if the first label is 1. Depth alone does not give the distance between siblings. For 4 and 5 you must go up to 2 before going down.",
    practice: [
      [
        "A cable joins each sensor to a central station through a unique path. How many links does each signal cross?",
        "Read n m, edges and the central station. Print distances by label.",
        "4 3\n1 2\n2 3\n2 4\n2",
        "1 0 1 1",
        "Rooting at 2 makes every other sensor a direct child.",
      ],
      [
        "A request must be escalated exactly two managers. Who receives it?",
        "Read n m, links, then the root and starting employee. Print the second manager or −1 if absent.",
        "4 3\n1 2\n2 3\n3 4\n1 4",
        "2",
        "Follow the saved parents from 4 to 3 and then 2. Stop early if the chain ends.",
      ],
    ],
  },
  subtrees: {
    summary:
      "Count each vertex and all its descendants. This is tree DP. Each parent combines the answers its children return.",
    question:
      "How many people belong to each manager’s team, including the manager?",
    idea: "Counting separately from each manager repeats the same work. In a chain this takes n + (n − 1) + … + 1 visits. Instead let size[u] start at 1 and add size[v] for every child v after that child finishes. Leaves return 1.",
    example:
      "Both 4 and 5 contribute one to 2. Including 2 itself gives 3. Vertex 3 also returns 3. The root combines 1 + 3 + 3 = 7. Read the final sizes by label as 7 3 3 1 1 1 1.",
    proof:
      "Every descendant has a unique first edge down from its ancestor. This divides descendants into disjoint child subtrees. Adding those sizes counts each descendant exactly once. The extra one counts the current vertex.",
    pitfall:
      "A question about strict descendants excludes the manager. Print size[u] − 1. A common error is to combine a child before its recursive call returns, when its count is incomplete.",
    practice: [
      [
        "Report how many other employees each manager supervises directly or indirectly.",
        "Read n m, reporting links and the CEO. Print strict descendant counts by label.",
        "4 3\n1 2\n1 3\n2 4\n1",
        "3 1 0 0",
        "The subtree sizes are 4, 2, 1 and 1. Subtract one from each.",
      ],
      [
        "Cut the cable above a station. How many stations lose contact with the root?",
        "Read n m, links, then root and a non-root station.",
        "5 4\n1 2\n1 3\n3 4\n3 5\n1 3",
        "3",
        "The removed edge isolates exactly the subtree of 3, including 4 and 5.",
      ],
    ],
  },
  diameter: {
    summary:
      "Find the longest simple path between any two vertices by joining the two longest downward branches at each vertex. The highlighted edges show the best path found so far.",
    question:
      "Which two stations are farthest apart if each connection costs one hop?",
    idea: "Running a search from every station takes quadratic time. Instead pass one number up from each child, the length of its longest downward path. Add one for the connecting edge. Keep the largest two lengths from distinct children, using zero for a missing branch. Their sum is the best path turning at this vertex.",
    example:
      "At 2 the branches to 4 and 5 each have length 1. Joining them gives 2. Pass only the longer single arm, of length 1, up to 1. At 1 both arms now have length 2, so the route 4 → 2 → 1 → 3 → 6 gives 4 edges.",
    proof:
      "Every simple path has one highest vertex relative to the chosen root. It uses either two different child branches there, one branch if that vertex is an endpoint, or none for a singleton. Considering the two longest arms at every vertex therefore covers an optimal path.",
    pitfall:
      "The answer need not pass through the chosen root. Root a chain at its end, then in the middle. Heights change while the diameter stays fixed. Returning the sum of both arms to the parent would create a fork instead of a path.",
    practice: [
      [
        "How long can a courier travel without revisiting a town?",
        "Read n m and two-way roads forming a tree. Print the maximum number of edges.",
        "5 4\n1 2\n1 3\n3 4\n3 5",
        "3",
        "The path 2 → 1 → 3 → 4 has three edges. Ending at 5 ties it.",
      ],
      [
        "Place one marker at every stop on the longest simple hiking trail. How many markers are required?",
        "Read n m and links. Print the number of vertices on a longest route.",
        "4 3\n1 2\n2 3\n3 4",
        "4",
        "Three edges connect four stops. Add one to the diameter, including for a single isolated stop.",
      ],
    ],
  },
};
