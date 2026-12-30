/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function (s, k) {
    let i = 0;
    let arr = Array(26).fill(0);
    let maxWindow = 0;
    for (let j = 0; j < s.length; j++) {
        let index = s[j].charCodeAt(0) - 'A'.charCodeAt(0);
        ++arr[index];
        if (!isWindowValid(arr, k)) {
            --arr[s[i].charCodeAt(0) - 'A'.charCodeAt(0)];
            i++;
        }
        maxWindow = Math.max(maxWindow, j - i + 1);
    }
    return maxWindow;
};

var isWindowValid = function (arr, k) {
    let totalCount = 0;
    let maxCount = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]) totalCount += arr[i];
        maxCount = Math.max(maxCount, arr[i]);
    }
    return totalCount - maxCount <= k;
}