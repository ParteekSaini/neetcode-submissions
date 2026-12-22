class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let l = 0;
        let r = height.length-1;
        let leftMax = height[l];
        let rightMax = height[r];
        let result = 0;
        let waterAtLeft = -1;
        let waterAtRight = -1
        let i = 0;
        while(l<r)
        {
           
            if(leftMax <=rightMax)
            {
                l++;
                i = l;
                leftMax = Math.max(leftMax , height[l])
            }else if(rightMax < leftMax)
            {
                r--;
                i=r;
                rightMax = Math.max(rightMax , height[r]);
            }
            let waterAtI = Math.min(leftMax, rightMax) - height[i];
            if(waterAtI>0)
            {
                result+=waterAtI;
            }
        }
        return result;
    }
}
