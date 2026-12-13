class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encodesString="";
        
        for (let word of strs)
        {
            encodesString+= word.length.toString() + "#"+ word;
        }
        return encodesString;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
decode(str) {
    let decodedString = [];
    let word = "";
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (count === 0) {
            let numStr = "";
            while (str[i] !== "#") {
                numStr += str[i];
                i++;
            }
            count = parseInt(numStr);

            if (count === 0) {
                decodedString.push("");
            }
            continue;
        }

        if (count > 0) {
            word += str[i];
            count--;
        }

        if (count === 0) {
            decodedString.push(word);
            word = "";
        }
    }

    return decodedString;
}
}
