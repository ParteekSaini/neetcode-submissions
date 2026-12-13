class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        var set = new Set();
        set.add(nums[0]);

        for(var i=1; i<nums.length ;i++)
        {
            if(set.has(nums[i]))
            {
                return true;
            }else{
                set.add(nums[i]);
            }
            
        }
        return false;
    }
}
