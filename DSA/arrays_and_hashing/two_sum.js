class Solution {
  /**
   * @param {number[]} nums
   * @param {number} target
   * @return {number[]}
   */
  twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
      const complement = target - nums[i];
      if (map.has(complement)) {
        return [i, map.get(complement)];
      }
      map.set(nums[i], i);
    }
    return [];
  }
}

const solution = new Solution();
console.log(solution.twoSum([2, 7, 9, 11], 9));
console.log(solution.twoSum([2, 7, 9, 11], 1));

/*
T: O(n) - we need to iterate one time over the array of nums
S: O(n) - the maps costs extra memory
*/