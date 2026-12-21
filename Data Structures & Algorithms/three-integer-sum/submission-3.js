class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {

        let sortedNums = nums.sort((a,b) => a-b);
       
        let result = [];

        for(let i=0 ; i < sortedNums.length ; i++)
        {
            if(i> 0 && sortedNums[i] === sortedNums[i-1])
            {
                continue;
            }
            let l = i+1;
            let r = sortedNums.length-1;

            while(l<r)
            {
                let sum = sortedNums[i] + sortedNums[l] + sortedNums[r];
                if(sum > 0)
                {
                    r--;
                }
                else if(sum <0)
                {
                    l++;
                   
                }else{
                    result.push([sortedNums[i] , sortedNums[l] , sortedNums[r]]);
                    l++;
                     r--;
                     while(l<r && sortedNums[l]===sortedNums[l-1])
                     {
                        l++;
                     }
                }
               
            }
        }

        return result;
    }
}
