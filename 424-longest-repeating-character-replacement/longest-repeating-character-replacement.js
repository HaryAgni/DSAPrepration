/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
    let i = 0;
    let arr = Array(26).fill(0);
    let maxCount = 0;
    let maxWindow = 0;
    for (let j = 0; j < s.length; j++) {
        let index = s[j].charCodeAt(0) - 'A'.charCodeAt(0);
        ++arr[index];
        maxCount = Math.max(maxCount, arr[index])
        if ((j - i + 1) - maxCount > k) {
            --arr[s[i].charCodeAt(0) - 'A'.charCodeAt(0)];
            i++;
        }
        maxWindow = Math.max(maxWindow, j - i + 1);
    }
    return maxWindow;
};
