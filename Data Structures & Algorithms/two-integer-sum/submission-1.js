class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        let sumMap = new Map();
        let result = [];
        sumMap.set(nums[0] , 0);

        for(let i = 1 ; i<nums.length ; i++)
        {
            if(sumMap.has(target - nums[i])){
                if(nums[i]< target-nums[i])
                {
                    result.push(i);
                    result.push(sumMap.get(target - nums[i]));
                }
                else{
                    result.push(sumMap.get(target - nums[i]));
                    result.push(i);
                }
            }else{
                sumMap.set(nums[i] , i);
            }
        }
        return result;
    }
}
