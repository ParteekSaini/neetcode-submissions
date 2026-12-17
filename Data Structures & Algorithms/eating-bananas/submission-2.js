class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {

        let l = 1;
        let r = -1;

        for(let i = 0 ; i <piles.length ; i++)
        {
            r = Math.max(r, piles[i]);
        }
        
        let mid = 0;
        let result = r;
        while(l<=r)
        {
            mid = l + Math.floor((r - l)/2);
           let time = 0;
            for(let i = 0 ; i<piles.length ; i++)
            {
                time+= Math.ceil(piles[i]/mid);
            }
           
            if(time > h){
                l = mid+1;
                
            }
            else if(time <=h)
            {
                r = mid-1;
                result = Math.min(result , mid);
            }
            
        }
        return result;
    }
}
