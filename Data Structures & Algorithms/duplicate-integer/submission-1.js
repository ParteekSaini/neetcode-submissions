class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {

        let mySet = new Set();
        mySet.add(nums[0]);

        for(let i = 1 ; i <nums.length ; i++)
        {
            if(mySet.has(nums[i])){
                return true;
            }
            else{
                mySet.add(nums[i]);
            }
        }
        return false;
    }
}
