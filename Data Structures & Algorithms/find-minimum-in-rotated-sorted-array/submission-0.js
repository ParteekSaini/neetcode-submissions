class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {

        let l = 0;
        let r = nums.length-1;
        let result=nums[0];
        while(l<=r)
        {
            if(nums[l] < nums[r]){
                result = Math.min(result , nums[l]);
                break;
            }
            const mid = l + Math.floor((r-l)/2);
            result = Math.min(result , nums[mid]);
            if(nums[mid]>= nums[l])
            {
                l = mid+1;
            }else
            {
                r=mid-1;
               
            }
        }
        return result;
    }
}
