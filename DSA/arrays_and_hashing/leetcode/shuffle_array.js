/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
var shuffle = function (nums, n) {
    const x1 = [];
    const x2 = [];
    const answer = [];
    for (let i = 0; i < n; i++) {
        x1.push(nums[i]);
    }

    for (let i = n; i < nums.length; i++) {
        x2.push(nums[i]);
    }

    let i = 0;
    
    while (i < x1.length && i < x2.length) {
        answer.push(x1[i]);
        answer.push(x2[i]);
        i++;
    }
    return answer;
};

console.log(shuffle([2,5,1,3,4,7], 3));

/*
T: O(n)
S: O(n)
*/