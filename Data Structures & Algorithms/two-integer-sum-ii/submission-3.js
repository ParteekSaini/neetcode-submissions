class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {

        let myMap = new Map();

        for(let i = 0 ; i<numbers.length ; i++)
        {
            if(myMap.has(target - numbers[i]))
            {
                return [myMap.get(target - numbers[i])+1 , i+1];
            }else{
                myMap.set(numbers[i] , i);
            }
        }
    }
}
