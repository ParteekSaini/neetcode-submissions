class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        let sumMap = new Map();
        sumMap.set(nums[0] , 0);

        for(let i = 1 ; i<nums.length ; i++)
        {
            if(sumMap.has(target - nums[i])){
                if(nums[i]< target-nums[i])
                {
                    return [i , sumMap.get(target - nums[i])];
                }
                else{
                    return [sumMap.get(target - nums[i]), i];
                }
            }else{
                sumMap.set(nums[i] , i);
            }
        }
       
    }
}
