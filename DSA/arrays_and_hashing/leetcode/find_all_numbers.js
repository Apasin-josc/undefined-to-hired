/* 
Given an array nums of n integers where nums[i] 
is in the range [1, n], return an array of all the integers 
in the range [1, n] that do not appear in nums.

 
Example 1:
Input: nums = [4,3,2,7,8,2,3,1]
Output: [5,6]

Example 2:
Input: nums = [1,1]
Output: [2] 
*/

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function (nums) {
  //const answer = new Array(nums.length).fill(0);
  //console.log(answer);
  const seenNumbers = new Set();
  const duplicatedNums = [];
  const answer = [];
  for (let num of nums) {
    if (seenNumbers.has(num)) {
      duplicatedNums.push(num);
    }
    seenNumbers.add(num);
  }

  for (let i = 1; i <= nums.length; i++) {
    if (!seenNumbers.has(i)) answer.push(i);
  }
  
  return answer;
};

console.log(findDisappearedNumbers([4, 3, 2, 7, 8, 2, 3, 1]));
