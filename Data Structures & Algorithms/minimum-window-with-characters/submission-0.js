class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {

        if(t.length === 0){
            return "";
        }

        let needMap = new Map();
        let haveMap = new Map();

        for(let i = 0 ; i<t.length ; i++)
        {
            needMap.set(t[i] , (needMap.get(t[i]) || 0) +1);
        }

        let l = 0;
        let r = 0;
        let result = [-1,-1];
        let resultLength = 110000;
        let needCount = needMap.size;
        let haveCount = 0;

        for(;r<s.length; r++)
        {
            let char = s[r];
            haveMap.set(char , (haveMap.get(char)||0)+1);

            if(needMap.has(char) && haveMap.get(char) == needMap.get(char))
            {
                haveCount+=1;
            }

            while(haveCount == needCount){
                if(r-l+1 < resultLength)
                {
                    result = [l,r];
                    resultLength = r-l+1;
                }

                haveMap.set(s[l] , haveMap.get(s[l]) -1);
                if(needMap.has(s[l]) && haveMap.get(s[l])< needMap.get(s[l]))
                {
                    haveCount-=1;
                }
                l++;
            }
        }
            return resultLength === 11000000? "" :s.slice(result[0], result[1]+1);

    }
}
