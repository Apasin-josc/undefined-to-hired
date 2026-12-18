class Solution {
  /**
   * @param {number[]} nums
   * @return {boolean}
   */

  /**
   * Given an integer array nums, return true if any value
   * appears more than once in the array, otherwise return false.
   */
  hasDuplicate(nums) {
    const seen = new Set();
    for (let num of nums) {
      if (seen.has(num)) return true;
      seen.add(num);
    }
    return false;
  }
}

const solution = new Solution();
console.log(solution.hasDuplicate([1, 2, 3, 3]));

/*
T: O(n) - only one loop
S: O(n) - the Set costs extra memory
*/
