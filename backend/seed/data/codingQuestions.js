// Sample set — expand this array to reach ~200 items.
module.exports = [
  {
    title: "Two Sum",
    description:
      "Given an array of integers and a target, return indices of the two numbers that add up to the target.",
    difficulty: "Easy",
    topic: "Arrays",
    constraints: "2 <= nums.length <= 10^4",
    testCases: [
      { input: "[2,7,11,15], target=9", expectedOutput: "[0,1]", isHidden: false },
      { input: "[3,2,4], target=6", expectedOutput: "[1,2]", isHidden: true },
    ],
    companyTags: ["Amazon", "Google"],
  },
  {
    title: "Reverse a Linked List",
    description: "Reverse a singly linked list and return the new head.",
    difficulty: "Easy",
    topic: "Linked List",
    constraints: "0 <= list length <= 5000",
    testCases: [
      { input: "1->2->3->4->5", expectedOutput: "5->4->3->2->1", isHidden: false },
    ],
    companyTags: ["Microsoft"],
  },
  {
    title: "Longest Substring Without Repeating Characters",
    description: "Find the length of the longest substring without repeating characters.",
    difficulty: "Medium",
    topic: "Strings",
    constraints: "0 <= s.length <= 5 * 10^4",
    testCases: [
      { input: '"abcabcbb"', expectedOutput: "3", isHidden: false },
      { input: '"bbbbb"', expectedOutput: "1", isHidden: true },
    ],
    companyTags: ["Google", "Facebook"],
  },
  {
    title: "Binary Tree Level Order Traversal",
    description: "Return the level order traversal of a binary tree's node values.",
    difficulty: "Medium",
    topic: "Trees",
    constraints: "0 <= number of nodes <= 2000",
    testCases: [
      { input: "[3,9,20,null,null,15,7]", expectedOutput: "[[3],[9,20],[15,7]]", isHidden: false },
    ],
    companyTags: ["Amazon"],
  },
  {
    title: "Merge Intervals",
    description: "Given an array of intervals, merge all overlapping intervals.",
    difficulty: "Medium",
    topic: "Arrays",
    constraints: "1 <= intervals.length <= 10^4",
    testCases: [
      { input: "[[1,3],[2,6],[8,10],[15,18]]", expectedOutput: "[[1,6],[8,10],[15,18]]", isHidden: false },
    ],
    companyTags: ["Google"],
  },
  {
    title: "N-Queens",
    description: "Place N queens on an N x N chessboard so that no two queens attack each other.",
    difficulty: "Hard",
    topic: "Backtracking",
    constraints: "1 <= n <= 9",
    testCases: [{ input: "n=4", expectedOutput: "2 solutions", isHidden: false }],
    companyTags: ["Microsoft"],
  },
  {
    title: "Word Break",
    description: "Given a string and a dictionary, determine if the string can be segmented into dictionary words.",
    difficulty: "Medium",
    topic: "Dynamic Programming",
    constraints: "1 <= s.length <= 300",
    testCases: [
      { input: '"leetcode", ["leet","code"]', expectedOutput: "true", isHidden: false },
    ],
    companyTags: ["Amazon", "Facebook"],
  },
  {
    title: "Course Schedule (Topological Sort)",
    description: "Determine if it's possible to finish all courses given prerequisite pairs.",
    difficulty: "Hard",
    topic: "Graphs",
    constraints: "1 <= numCourses <= 2000",
    testCases: [
      { input: "numCourses=2, prerequisites=[[1,0]]", expectedOutput: "true", isHidden: false },
    ],
    companyTags: ["Google"],
  },
];
