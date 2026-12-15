class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        let sumMap = new Map();
       
        for(let i = 0 ; i<nums.length ; i++)
        {
            const diff = target - nums[i];
            if(sumMap.has(diff)){
            return [i , sumMap.get(diff)];
            }
                sumMap.set(nums[i] , i);
            
        }
        return [];
       
    }
}
