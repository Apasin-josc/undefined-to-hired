/* 
Given an integer array nums, return an array output where output[i] 
is the product of all the elements of nums except nums[i].
Each product is guaranteed to fit in a 32-bit integer.

Follow-up: Could you solve it in 
O(n) time without using the division operation?

Example 1:
Input: nums = [1,2,4,6]
Output: [48,24,12,8]

Example 2:
Input: nums = [-1,0,1,2,3]
Output: [0,-6,0,0,0] 
*/
class Solution {
  /**
   * @param {number[]} nums
   * @return {number[]}
   */
  productExceptSelf(nums) {
    let left = 1;
    let right = 1;
    let leftProduct = [];
    let rightProduct = [];
    let answer = [];

    for (let i = 0; i < nums.length; i++) {
      leftProduct.push(left);
      left *= nums[i];
    }

    for (let j = nums.length - 1; j >= 0; j--) {
      rightProduct.push(right);
      right *= nums[j];
    }

    let rightProductSorted = rightProduct.reverse();
    for (let i = 0; i < nums.length; i++) {
      answer.push(leftProduct[i] * rightProductSorted[i]);
    }

    return answer;
  }
}

const solution = new Solution();
console.log(solution.productExceptSelf([1, 2, 4, 6]));

/*
T: O(n) because the reverse is like using two pointers and flipping the array
S: O(n)
*/