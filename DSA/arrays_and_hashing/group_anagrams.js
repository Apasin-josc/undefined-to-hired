class Solution {
  /**
   * @param {string[]} strs
   * @return {string[][]}
   */
  groupAnagrams(strs) {
    const map = new Map();
    for (let str of strs) {
      const key = str.split("").sort().join("");
      if (map.has(key)) {
        map.get(key).push(str);
      } else {
        map.set(key, [str]);
      }
    }
    return Array.from(map.values());
  }
}

const solution = new Solution();
console.log(
  solution.groupAnagrams(["act", "pots", "tops", "cat", "stop", "hat"]),
);

/*
T: O(m · k log k)
S: O(n)

O: [["hat"],["act", "cat"],["stop", "pots", "tops"]]
*/
