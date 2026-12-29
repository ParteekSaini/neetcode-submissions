class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l =0;
        let r = 0;
        let myMap = new Map();
        let result  = 0;

        while(r<s.length)
        {
            if(myMap.has(s[r]))
            {
               l = Math.max( l , myMap.get(s[r])+1);
            }
            
                myMap.set(s[r] , r);
                result = Math.max(result , r-l+1);
            
            r++;
        }
        return result;
    }
}
