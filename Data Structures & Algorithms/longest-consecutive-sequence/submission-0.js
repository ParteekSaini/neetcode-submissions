class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const mySet = new Set(nums);
        let seqLength = 0;
        

        for(let num of nums)
        {
            if(!mySet.has(num -1)){
                let length = 0;
                while(mySet.has(num+length))
                {
                    length+=1;
                }
                if(length > seqLength)
                {
                    seqLength = length;
                }
            }
        }
        return seqLength;

    }
}
