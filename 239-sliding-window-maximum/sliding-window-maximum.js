/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function (nums, k) {
    let i = 0;
    let q = [];
    let ans = [];
    for (let j = 0; j < nums.length; j++) {
        while (q.length && q[q.length - 1] < nums[j]) q.pop();
        q.push(nums[j]);
        if (j + 1 >= k) {
            ans.push(q[0]);
            if (q[0] == nums[i]) q.shift();
            i++;
        }
    }
    return ans;
};