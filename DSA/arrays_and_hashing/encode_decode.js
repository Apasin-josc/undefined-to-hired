/**
Design an algorithm to encode a list of strings to a string. 
The encoded string is then sent over the network and is decoded back to the original
list of strings.

Machine 1 (sender) has the function:

String encode(List<String> strs) {
    // ... your code
    return encoded_string;
}
Machine 2 (receiver) has the function:

List<String> decode(String encoded_string) {
    // ... your code
    return decoded_strs;
}
So Machine 1 does:

String encoded_string = encode(strs);
and Machine 2 does:

List<String> decoded_strs = decode(encoded_string);
decoded_strs in Machine 2 should be the same as the input strs in Machine 1.

Implement the encode and decode methods.

Example 1:
Input: strs = ["Hello","World"]
Output: ["Hello","World"]
Explanation:
Solution solution = new Solution();
String encoded_string = solution.encode(strs);
// Machine 1 ---encoded_string---> Machine 2
List<String> decoded_strs = solution.decode(encoded_string);

Example 2:
Input: strs = [""]
Output: [""]
 */

class Solution {
  /**
   * @param {string[]} strs
   * @return {string}
   */
  encode(strs) {
    let encodedArray = [];
    for (let str of strs) {
      let stringToPush = `${str.length}#${str}`;
      encodedArray.push(stringToPush);
    }
    return encodedArray.join("");
  }

  /**
   * @param {string} str
   * @returns {string[]}
   */
  decode(str) {
    let i = 0;
    const decodedArray = [];

    while (i < str.length) {
      let j = i;
      while (str[j] !== "#") j++;

      const length = Number(str.slice(i, j));
      const start = j + 1;
      const end = start + length;

      decodedArray.push(str.slice(start, end));
      i = end;
    }

    return decodedArray;
  }
}

const solution = new Solution();
const encoded_message = solution.encode(["Hello", "World"]);
const decoded_message = solution.decode(encoded_message);
//const encoded_message = solution.encode([""]);
//const decoded_message = solution.decode(encoded_message);
console.log(encoded_message);
console.log(decoded_message);
