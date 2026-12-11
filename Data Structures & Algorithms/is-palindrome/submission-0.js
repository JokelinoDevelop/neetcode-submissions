class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const regex = /[^a-zA-Z0-9]/g;
        const splitted = s.replace(regex, "").toLowerCase();
        for (let i = 0; i <= splitted.length / 2 - 1; i++) {
            if (splitted[i] !== splitted[splitted.length - i - 1]) {
                return false;
            }
        }
        return true;
    }
}
