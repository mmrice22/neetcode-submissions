class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = {};
        const frequency = Array.from({length: nums.length + 1}, () => []);

        for (const num of nums) {
            count[num] = (count[num] || 0) + 1;
        }

        for (const num in count) {
            frequency[count[num]].push(parseInt(num));
        }

        const res = [];
        for (let i = frequency.length - 1; i > 0; i--) {
            for (const num of frequency[i]) {
                res.push(num);
                if (res.length === k) {
                    return res;
                }
            }
        }
    }
}
