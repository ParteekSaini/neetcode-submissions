class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {

        let maxLeft = [];
        let maxRight = [];
        let max=0;
        let result=0;
        maxLeft[0] = 0;
        maxRight[height.length-1] = 0;

        for(let i = 1; i<height.length-1;i++){
            
                max = Math.max(max, height[i-1]);
                maxLeft[i] = max;
                
            
        }
        max = 0;
        for(let i = height.length-2 ; i>0 ; i--)
        {
            max = Math.max(max, height[i+1]);
                maxRight[i] = max;
            
        }

        for(let i = 1; i<height.length-1 ;i++){

            const area = Math.min(maxLeft[i], maxRight[i]) - height[i];
            
            if(area>0)
            {
                result+=area;
            }
        }
        return result;
    }
}
