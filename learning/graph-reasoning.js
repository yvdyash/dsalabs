// Each pair explains the choice of algorithm and accounts for its work.
export const reasoning = {
  dfs: [
    "Imagine exploring a maze with a notebook. Listing every walk can repeat a corridor forever. Mark a room on entry and save the next door to try when you return. A stack is the notebook, with the most recent unfinished room on top.",
    "Each room enters the stack once. Resuming at the saved door means each adjacency entry is inspected once. Even a long chain needs at most V active visits.",
  ],
  bfs: [
    "A deep route to a station might hide a direct link. Imagine sending a wave out one stop per minute. A queue keeps all arrivals in minute one ahead of any arrival in minute two. This argument requires equal travel costs.",
    "Marking on arrival gives at most V insertions into the queue. Scanning neighbor lists examines each directed edge once or each two-way edge twice.",
  ],
  components: [
    "Asking separately whether every pair of towns is connected repeats trips. One flood from any town labels its entire island. Keep those labels between floods. A new starting town then means a genuinely new island.",
    "Although there is a search inside a loop, the searches visit disjoint groups. Together they process at most V vertices and twice E adjacency entries. The labels and queue each hold at most V items.",
  ],
  kahn: [
    "Repeatedly scanning a whole task list to find a ready task wastes work. Give each task a counter of unfinished prerequisites. Finishing one task can only unlock its direct successors.",
    "Initialize V counters and count each arrow once. Each arrow later triggers one decrement. A counter reaches zero at most once, so each task joins the queue at most once.",
  ],
  bipartite: [
    "Trying all team assignments gives two choices per person. Instead, choose one person’s team arbitrarily. Every neighbor is now forced onto the opposite team. Swapping the names of both teams cannot resolve a conflict.",
    "Each vertex gets one label. Each two-way edge is checked at most twice, once from each end. The queue and labels each use at most V slots.",
  ],
  dijkstra: [
    "A bus with more stops may be cheaper. Treat every new price as an offer and process the cheapest outstanding offer first. A cheaper detour would have to pass through an unsettled stop whose price was already lower, which the priority queue would have served first.",
    "Each finalized vertex scans its outgoing edges once. Each edge can produce at most one improvement during that scan. Even with old offers still in the heap, there are at most E + 1 pushes and as many removals, each taking logarithmic time in the heap size.",
  ],
  zeroone: [
    "Think of free transfers and paid rides costing one ticket. Ordinary BFS counts both as one hop. Dijkstra would work, but only two prices need attention at once, the current price and one more. A deque keeps them in that order.",
    "Each finalized vertex scans its edges once. Improvements can leave old entries, but there are at most E improvements. A deque supports constant-time operations at both ends. Using a list that shifts every remaining item when removing the first would lose that advantage.",
  ],
  kruskal: [
    "Suppose you pay once to build each road. You want the whole network connected, even if some trips take a longer route. Consider the group at one end of the next accepted road. An optimal tree without that road must connect the group to the outside. Adding our road forms a cycle. Remove another road on that cycle crossing the same boundary. It cannot be cheaper than our choice, so the new tree is still optimal.",
    "Start with V separate groups. Sorting E roads takes O(E log(E + 2)) time. The Playground starters keep each group as a tree. Attaching the smaller tree under the larger and shortening paths during lookups make the average cost over many group checks nearly constant. The animation relabels the whole group to make it visible. The sorted road list and group records take space proportional to E + V.",
  ],
  floyd: [
    "Suppose every city needs a fare chart to every other city. Start with direct fares and zero for staying put. Allow one transfer city at a time. For each origin and destination compare the old fare with the two fares through that city. Keeping the transfer loop outermost ensures both legs use only previously allowed transfers.",
    "There are V choices for the transfer, V for the start and V for the end. Each triple needs a sum and comparison. Reusing one V by V table saves storing a separate chart for every transfer.",
  ],
};
