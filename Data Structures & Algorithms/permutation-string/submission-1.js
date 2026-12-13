class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {

        if(s1.length > s2.length)
        {
            return false;
        }
        let count1 = new Map();
        let count2 = new Map();
        for(let i = 0 ;i <s1.length ; i++)
        {
            count1.set(s1[i] , (count1.get(s1[i]) || 0) +1);
            count2.set(s2[i] , (count2.get(s2[i]) || 0) +1);
        }

        let l=0;
        let r = s1.length-1;
      

        while(r<s2.length)
            
        {
            let allMatch = true;
            for (let [ch, freq] of count2)
            {
                if(count1.get(ch) !== freq)
            {
                allMatch = false;
                break;
            }
            }

            if(allMatch)
            {
                return true;
            }

            const leftChar = s2[l];
            count2.set(leftChar , count2.get(leftChar) -1);
                if (count2.get(leftChar) === 0) {
                count2.delete(leftChar);
            }

            l++;
            r++;

            if (r < s2.length) {
                count2.set(s2[r], (count2.get(s2[r]) || 0) + 1);
            }
             
            

        }
        return false;
    }
}
