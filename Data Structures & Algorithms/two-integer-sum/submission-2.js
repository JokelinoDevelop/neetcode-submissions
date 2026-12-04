class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numsMap = {}
        
        for(let i = 0; i<=nums.length - 1; i++){
            const value = nums[i] 
            const difference = target - value

            if(numsMap[difference] !== undefined) {
                return [numsMap[difference], i]
            }
            numsMap[value] = i
        }
        return
    }
}
