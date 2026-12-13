class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let product = Array(nums.length).fill(1);
        let multi = 1;
        let count = 0;
        let zero = 0;
        for (let i=0 ; i<nums.length ; i++)
        {
            if(nums[i]==0)
            {
                zero = i
                count+=1;
                continue;
            }
            multi = multi * nums[i];
        }
        console.log(multi);
        if(count==1){
            
            product.fill(0);
            product[zero] = multi;
            return product;
        }
        else if(count > 1)
        {
            product.fill(0);
            return product;
        }
        else{
            for(let i=0 ; i<nums.length ; i++)
        {
           
            product[i] = multi/nums[i];
        }
        return product;
        }

        
    }
}
