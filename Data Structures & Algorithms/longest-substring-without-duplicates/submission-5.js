class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l = 0;
        let r = 0;
        let myMap = new Map();
        let result = 0;

        while(r<s.length){
            
            if(!myMap.has(s[r]))
            {
                myMap.set(s[r] , (myMap.get(s[r])||0)+1);
                result = Math.max(result , r-l+1);
               
                r++;
            }else{
                while (myMap.has(s[r])) {
                myMap.delete(s[l]);
                l++;
            }
            }
        }
        return result;
    }
}
