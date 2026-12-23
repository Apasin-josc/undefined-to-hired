/*
You have a set of integers s, which originally contains all the numbers from 1 to n. 
Unfortunately, due to some error, one of the numbers in s got duplicated to another number
in the set, which results in repetition of one number and loss of another number.

You are given an integer array nums representing the data status of this
set after the error.

Find the number that occurs twice and the number that is missing and return 
them in the form of an array.

Example 1:
Input: nums = [1,2,2,4]
Output: [2,3]

Example 2:
Input: nums = [1,1]
Output: [1,2]

Example 3:
Input: nums = [2,2]
Output: [2,1]
*/

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findErrorNums = function (nums) {
  const seenNumbers = new Set();
  let duplicatedNumber;
  let sum = 0;
  let totalSum = 0;

  let i = 0;
  while (i < nums.length + 1) {
    sum += i;
    i++;
  }

  for (let num of nums) {
    totalSum += num;
  }

  for (let num of nums) {
    if (seenNumbers.has(num)) {
      duplicatedNumber = num;
    }
    seenNumbers.add(num);
  }

  return [duplicatedNumber, sum - (totalSum - duplicatedNumber)];
};

console.log(findErrorNums([1, 2, 2, 4]));
console.log(findErrorNums([1, 2, 3, 4, 5, 6, 6, 7]));
console.log(findErrorNums([1, 1]));
console.log(findErrorNums([2, 2]));

/*
T: O(n)
S: O(n)
*/
