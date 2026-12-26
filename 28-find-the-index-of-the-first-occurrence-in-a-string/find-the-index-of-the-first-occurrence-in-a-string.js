/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function (haystack, needle) {
    for (let i = 0; i <= haystack.length - needle.length; i++) {
        let j = 0;
        let k = i;
        while (j < needle.length) {
            if (needle[j] == haystack[k]) {
                j++;
                k++;
            }
            else break;
        }
        if (j == needle.length) return i;
    }
    return -1;
};