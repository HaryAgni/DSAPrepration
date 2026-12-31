/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function (s1, s2) {
    if(s1.length>s2.length) return false;
    let hashA = Array(26).fill(0);
    let hashB = Array(26).fill(0);
    let base = 'a'.charCodeAt(0);
    for (let i = 0; i < s1.length; i++) {
        ++hashA[s1[i].charCodeAt(0) - base];
        ++hashB[s2[i].charCodeAt(0) - base];
    }
    let i = 0;
    let j = i + s1.length - 1;
    while (j < s2.length - 1) {
        if (isHashSame(hashA, hashB)) return true;
        --hashB[s2[i].charCodeAt(0) - base];
        i++;
        j++;
        ++hashB[s2[j].charCodeAt(0) - base];
    }
    if (isHashSame(hashA, hashB)) return true;
    return false;
};
var isHashSame = function (hashA, hashB) {
    for (let i = 0; i < 26; i++) {
        if (hashA[i] !== hashB[i]) return false;
    }
    return true;
}