class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let prefix = 1;
        let postfix = 1;
        let output = Array(nums.length).fill(1);
            output[0] = prefix;
            
        for(let i=1 ;i < nums.length; i++)
        {
            prefix = prefix * nums[i-1];
            output[i]=prefix;
        }
        for(let i = nums.length-2 ; i>=0 ;i--)
        {
            postfix = postfix*nums[i+1];
            output[i]= output[i]*postfix;
        }
        return output;
    }
}
