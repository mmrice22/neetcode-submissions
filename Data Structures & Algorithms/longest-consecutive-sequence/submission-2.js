class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const setNums = new Set(nums);
        let longest = 0;

        nums.map(num => {
            if (!setNums.has(num - 1)) {
                let length = 0;
                while (setNums.has(num + length)) {
                    length += 1;
                    longest = Math.max(length, longest);
                }
            }
        });
        return longest;
    }
}