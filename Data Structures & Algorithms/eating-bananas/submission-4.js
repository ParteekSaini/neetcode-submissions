class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let l = 1;
        let r = Math.max(...piles);
        let result = r;
        while(l<=r)
        {
            let mid = l + Math.floor((r-l)/2);
            let tempH = 0;
            for(let i = 0; i< piles.length;i++)
            {
                tempH+= Math.ceil(piles[i]/mid);
            }
            if(tempH<=h)
            {
                r=mid-1;
                result = Math.min(result , mid);
            }else{
                l = mid+1;
            }
            
        }
        return result;
    }
}
