class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {

        let lowerCase = s.split(" ").join("").toLowerCase();
        const cleanStr = lowerCase.replace(/[^a-zA-Z0-9]/g, '');

        let reversestring = cleanStr.split("").reverse().join("");

        if(cleanStr===reversestring)
        {
            return true;
        }
        return false;

    }
}
