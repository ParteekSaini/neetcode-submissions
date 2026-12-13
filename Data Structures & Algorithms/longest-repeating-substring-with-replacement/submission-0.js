class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {

        let charMap = new Map();
        let result = 0;
        let left = 0;
        let maxFreq =0;

        for(let right = 0 ; right < s.length ; right++)
        {
            charMap.set(s[right] , (charMap.get(s[right]) || 0 ) +1);
            maxFreq = Math.max(maxFreq , charMap.get(s[right]));
            while(((right - left +1) - maxFreq) >k)
            {
                charMap.set(s[left] , charMap.get(s[left]) -1);
                left++;
            }

            result = Math.max(result , right - left+1)
        }
        return result;
    }
}
