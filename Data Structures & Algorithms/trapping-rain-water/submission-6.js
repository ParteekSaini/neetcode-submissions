class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        
        let result = 0;

        let left =0;
        let right = height.length-1;
        let maxLeft = height[left];
        let maxRight = height[right];
        let i =1;
        while(left < right)
        {
            if(maxLeft<=maxRight)
            {
                left++;
               // i = left;
                maxLeft = Math.max(maxLeft, height[left]);
                result+= maxLeft - height[left];
            }
            else{
                right--;
                //i=right;
                maxRight = Math.max(maxRight , height[right]);
                result+= maxRight - height[right];
            }
          //  const area  = Math.min(maxLeft,maxRight) - height[i];
           // if(area>0)
            //{
              //  result+=area;
           // }
        }
        return result;
    }
}
