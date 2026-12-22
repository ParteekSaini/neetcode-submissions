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
            
            if(!mySet.has(s[r]))
            {
                mySet.add(s[r]);
                result = Math.max(result , r-l+1);
               
                r++;
            }else{
                while (mySet.has(s[r])) {
                mySet.delete(s[l]);
                l++;
            }
            }
        }
        return result;
    }
}
