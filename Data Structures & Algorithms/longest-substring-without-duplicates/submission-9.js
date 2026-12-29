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
            if(!myMap.has(s[r]))
            {
                myMap.set(s[r] , r);
                result = Math.max(result , myMap.size);
            }
            else{
                let len = myMap.get(s[r]);
                while(l<=len)
                {
                    myMap.delete(s[l]);
                    l++;
                }
                myMap.set(s[r], r);
            }
            r++;
        }
        return result;
    }
}
