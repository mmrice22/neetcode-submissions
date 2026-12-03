class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const indicies = [0, 1, 2, 3, 4, 5, 6, 7, 8];

        const rowsValid = board.map(row => {
            const seen = new Set();
            for (const cell of row) {
                if (cell === ".") continue;
                if (seen.has(cell)) return false;
                seen.add(cell);
            }
            return true;
        });

        const columnsValid = indicies.map(col => {
            const seen = new Set();

            for (const row of board) {
                const cell = row[col];
                if (cell === ".") continue;
                if (seen.has(cell)) return false;
                seen.add(cell);
            }

            return true;
        })

        const squaresValid = indicies.map(square => {
            const seen = new Set();
            const startRow = Math.floor(square / 3) * 3;
            const startCol = (square % 3) * 3;

            for (const row of board.slice(startRow, startRow + 3))
            for (const cell of row.slice(startCol, startCol + 3)) {
                if (cell === ".") continue;
                if (seen.has(cell)) return false; 
                seen.add(cell);
            }
            return true;
        });

        return [...rowsValid, ...columnsValid, ...squaresValid].every(Boolean);
    }
}
