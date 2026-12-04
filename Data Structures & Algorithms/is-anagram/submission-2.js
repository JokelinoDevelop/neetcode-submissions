class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) return false;

        let sMap = {};
        let tMap = {};

        for (let i = 0; i <= s.length - 1; i++) {
            const sLetter = s[i];
            if (sMap[sLetter]) {
                sMap[sLetter]++;
            } else {
                sMap[sLetter] = 1;
            }
        }

        for (let i = 0; i <= t.length - 1; i++) {
            const tLetter = t[i];
            if (tMap[tLetter]) {
                tMap[tLetter]++;
            } else {
                tMap[tLetter] = 1;
            }
        }

        for (let key in sMap) {
            const sMapValue = sMap[key];
            const tMapValue = tMap[key];

            if (tMapValue === undefined || tMapValue !== sMapValue) {
                return false;
            }
        }

        return true;
    }
}
