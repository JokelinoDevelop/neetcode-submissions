class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        for (let i = 0; i <= nums.length - 1; i++) {
            const firstValue = nums[i];
            for (let j = i + 1; j <= nums.length - 1; j++) {
                const secondValue = nums[j];

                if (firstValue + secondValue === target) {
                    return [i, j];
                }
            }
        }
    }
}
