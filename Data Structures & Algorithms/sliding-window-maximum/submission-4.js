class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        let myMap = new Map();
        let result = [];

        for(let i = 0 ;i<k ;i++){
            myMap.set(nums[i] , (myMap.get(nums[i])|| 0) +1);
        }

        let l = 0;
        let r = k-1;

        while(r<nums.length)
        {
            
                const maxVal = Math.max(...myMap.keys());
                result.push(maxVal);
                myMap.set(nums[l] , myMap.get(nums[l])-1);
             
                if(myMap.get(nums[l]) === 0){
                    myMap.delete(nums[l]);
                }
                l++;
                r++;
                if(r<nums.length){
                    myMap.set(nums[r] , (myMap.get(nums[r])||0) +1)
                }

        }
        return result;

    }
}
