import { BoardCell, CenterStar, DoubleLetter, DoubleWord, NormalLetter, TripleLetter, TripleWord } from "../types"

export default function generateGameGrid(): BoardCell[][] {
  const grid: BoardCell[][] = []
  const rows = Array.from({ length: 15 }, (_, i) => i + 1) // 1 to 15
  const cols = Array.from({ length: 15 }, (_, i) => i + 1) // 1 to 15

  for (let r = 0; r < rows.length; r++) {
    const row: BoardCell[] = []
    for (let c = 0; c < cols.length; c++) {
      const position = `${cols[c]},${rows[r]}`
      let squareType: BoardCell['type']

      if (TripleWord.positions.includes(position)) {
        squareType = TripleWord
      } else if (DoubleWord.positions.includes(position)) {
        squareType = DoubleWord
      } else if (DoubleLetter.positions.includes(position)) {
        squareType = DoubleLetter
      } else if (TripleLetter.positions.includes(position)) {
        squareType = TripleLetter
      } else if (CenterStar.centerStar.includes(position)) {
        squareType = CenterStar
      } else {
        squareType = NormalLetter
      }

      row.push({
        type: squareType,
        row: rows[r],
        col: cols[c],
        currentTile: null,
      })
    }
    grid.push(row)
  }
  return grid
}