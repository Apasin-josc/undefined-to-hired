/*
Given an integer array nums and an integer k, return the k most frequent elements within the array.
The test cases are generated such that the answer is always unique.

You may return the output in any order.
Example 1:
Input: nums = [1,2,2,3,3,3], k = 2
Output: [2,3]

Example 2:
Input: nums = [7,7], k = 1
Output: [7]
*/
class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums, k) {
    const map = new Map();

    for (let num of nums) {
      map.set(num, (map.get(num) || 0) + 1);
    }

    const map_values = [];
    for (let [key, value] of map.entries()) {
      map_values.push([key, value]);
    }

    const sorted_map_values = map_values.sort((a, b) => b[1] - a[1]);
    const answer = [];

    let counter = 0;
    while (counter < k) {
      answer.push(sorted_map_values[counter][0]);
      counter++;
    }
    return answer;
  }
}

const solution = new Solution();
console.log(solution.topKFrequent([1, 1, 1, 1, 2, 2, 3, 3, 3], 2));

/*
T: O(n . log(n))
S: O(n)
*/
