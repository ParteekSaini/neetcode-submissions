class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l = 0;
        let r = 0;
        let mySet = new Set();
        let result = 0;

        while(r<s.length){
            
           while(mySet.has(s[r]))
           {
            mySet.delete(s[l]);
            l++
           }
           mySet.add(s[r] , r);
           result = Math.max(result , r-l+1);
           r++;
        }
        return result;
    }
}
