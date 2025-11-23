import { BoardCell, Tile, TileWithPosition } from "../types"

function checkLinearity(
  board: BoardCell[][],
  tiles: TileWithPosition[]
): boolean {
  /* Check if all tiles are in a single row or column with no gaps*/
  
  if (tiles.length === 0) return false
  if (tiles.length === 1) return true

  tiles.sort((a, b) => {
    if (a.row !== b.row) return a.row - b.row // Sort by row first
    return a.col - b.col // Then by column
  })
  const rowSet: Set<number> = new Set<number>() // Sets don't allow duplicate values
  const colSet: Set<number> = new Set<number>()
  tiles.forEach((tile) => {
    rowSet.add(tile.row)
    colSet.add(tile.col)
  })

  const isHorizontal: boolean = rowSet.size === 1
  const isVertical: boolean = colSet.size === 1

  if (!isHorizontal && !isVertical) return false // It is neither horizontal nor vertical

  if (isHorizontal) {
    // Check gaps horizontally by checking changing colums
    // The tiles array should be sorted
    const firstTilePostion = { row: tiles[0].row, col: tiles[0].col }
    const lastTilePosition = {
      row: tiles[tiles.length - 1].row,
      col: tiles[tiles.length - 1].col,
    }
    const allHorizontalPostions: { row: number; col: number }[] = [] // All possible positions between the first tile and the last tile

    // Since the rows are the same, I should loop through the changing columns
    for (let i = firstTilePostion.col + 1; i < lastTilePosition.col; i++) {
      allHorizontalPostions.push({
        row: tiles[0].row,
        col: i,
      })
    }
    allHorizontalPostions.unshift(firstTilePostion) // Add first tile position to the top of the array
    allHorizontalPostions.push(lastTilePosition) // Add last tile position to the end of the array

    // Check all the possible positions if there are actual gaps on the board, e.g squares with no tiles
    for (const pos of allHorizontalPostions) {
      const tileInThisPosition: Tile | null =
        board[pos.row - 1][pos.col - 1].currentTile //The minus 1 is because board index starts from 0, but row and col start from 1, e.g position '1,1' is at board[0][0]
      if (tileInThisPosition === null) return false // An empty space
    }
    return true
  } else {
    // Check gaps vertically by checking changing rows
    // The tiles array should be sorted
    const firstTilePostion = { row: tiles[0].row, col: tiles[0].col }
    const lastTilePosition = {
      row: tiles[tiles.length - 1].row,
      col: tiles[tiles.length - 1].col,
    }
    const allVerticalPosition: { row: number; col: number }[] = [] // All possible positions between the first tile and the last tile

    // Since the cols are the same, I should loop through the changing rows
    for (let i = firstTilePostion.row + 1; i < lastTilePosition.row; i++) {
      allVerticalPosition.push({
        row: i,
        col: tiles[0].col,
      })
    }
    allVerticalPosition.unshift(firstTilePostion) // Add first tile position to the top of the array
    allVerticalPosition.push(lastTilePosition) // Add last tile position to the end of the array

    // Check all the possible positions if there are actual gaps on the board, e.g squares with no tiles
    for (const pos of allVerticalPosition) {
      const tileInThisPosition: Tile | null =
        board[pos.row - 1][pos.col - 1].currentTile //The minus 1 is because board index starts from 0, but row and col start from 1, e.g position '1,1' is at board[0][0]
      if (tileInThisPosition === null) return false // An empty space
    }
    return true
  }
}

function checkConnectivity(
  board: BoardCell[][],
  tiles: TileWithPosition[],
  isFirstMove: boolean
): boolean {
  /* Check if the newly placed tiles connect with existing tiles on the board */
  if (isFirstMove) {
    // For the first move, one of the tiles must cover the center tile (8,8)
    const centerRow: number = 8
    const centerCol: number = 8
    return tiles.some(
      (tile) => tile.row === centerRow && tile.col === centerCol
    )
  } else {
    // Check if any of the tiles to be placed is adjacent to an existing tile on the board
    for (const tile of tiles) {
      // Check adjacent cells (up, down, left, right)
      const postionsToCheck = [
        { row: tile.row - 1, col: tile.col }, // Up - a row above
        { row: tile.row + 1, col: tile.col }, // Down - a row below
        { row: tile.row, col: tile.col - 1 }, // Left - a column to the left
        { row: tile.row, col: tile.col + 1 }, // Right - a column to the right
      ]

      for (const pos of postionsToCheck) {
        if (pos.row >= 0 && pos.row <= 14 && pos.col >= 0 && pos.col <= 14) {
          // It is within board bounds - (15 x 15) grid
          // Check if there's an existing tile
          const tileInThisPosition: Tile | null =
            board[pos.row - 1][pos.col - 1].currentTile //The minus 1 is because board index starts from 0, but row and col start from 1, e.g position '1,1' is at board[0][0]
          if (tileInThisPosition !== null) {
            // Check if the tile in this position is from previously placed tiles or from the pending tiles to be placed
            const isTileFromPendingTiles = tiles.find(
              (t) => t.row === pos.row && t.col === pos.col
            )
            if (!isTileFromPendingTiles) {
              return true // It is connected to an existing tile
            }
          }
        }
      }
    }
    return false // It is not connected to any existing tiles
  }
}

export default function validateTilePlacement(
  board: BoardCell[][],
  tilesToBePlaced: TileWithPosition[],
  isFirstMove: boolean
): boolean {
  /* Test the validity of the tile placement on the board */

  // Test the linearity, i.e all tiles are in a single row or column
  const isLinear: boolean = checkLinearity(board, tilesToBePlaced)
  if (!isLinear) {
    throw new Error('Tiles are not placed in a straight line with no gaps.')
  }

  // Test connectivity with existing tiles on the board
  const isConnected: boolean = checkConnectivity(
    board,
    tilesToBePlaced,
    isFirstMove
  )
  if (!isConnected) {
    throw new Error('Tiles do not connect with existing tiles on the board.')
  }

  return true
}
