class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s, t) {
    //checking if they have different length to return false asap
    if (s.length !== t.length) return false;

    // declaring some maps for creating a dictionary
    const s_map = new Map();
    const t_map = new Map();

    //populating both maps
    //for (let char of s) s_map[char] = (s_map[char] || 0) + 1;
    for (let char of s) s_map.set(char, (s_map.get(char) || 0) + 1);

    //for (let char of t) t_map[char] = (t_map[char] || 0) + 1;
    for (let char of t) t_map.set(char, (t_map.get(char) || 0) + 1);

    for (let [key, value] of s_map) {
      if(value !== t_map.get(key)) return false
    }
    return true
  }
}

const solution = new Solution();
console.log(solution.isAnagram("racecar", "carrace"));
console.log(solution.isAnagram("jar", "jam"));

/*
T: O(n) - we need to iterate one time over the maps to know if they are a valid anagram
S: O(n) - the maps costs extra memory
*/
