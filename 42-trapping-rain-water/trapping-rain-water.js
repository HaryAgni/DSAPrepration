/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function (height) {
    let left = 0;
    let right = height.length - 1;
    let maxLeft = height[0];
    let maxRight = height[right];
    ans = 0;
    while (left < right) {
        if (maxLeft <= maxRight) {
            left++;
            maxLeft = Math.max(maxLeft, height[left]);
            ans += maxLeft - height[left];
        }
        else{
            right--;
            maxRight = Math.max(maxRight, height[right]);
            ans += maxRight - height[right];
        }
    }
    return ans;
};