class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

        let i = 0;
        let j = heights.length-1; 
        let result = 0;

        while(i < j)
        {
             const area = (j-i) * Math.min(heights[i], heights[j]);
            result = Math.max(result, area);
            if(heights[i] <= heights[j])
            {
                i++;
            }else if(heights[j]< heights[i])
            {
                j--;
            }
        }
        return result;
    }
}
