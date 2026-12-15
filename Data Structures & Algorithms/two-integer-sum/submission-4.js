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
            const diff = target - nums[i];
            if(sumMap.has(diff)){
                
            return [i , sumMap.get(diff)];
                
            }else{
                sumMap.set(nums[i] , i);
            }
        }
       
    }
}
