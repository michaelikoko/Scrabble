import {  BoardCell, ExtractedWord, Tile, TileWithPosition } from "../types";

function extractWordInDirection(
  board: BoardCell[][],
  sortedTiles: TileWithPosition[],
  startPositionIndex: number, // Index of the tile in sortedTiles to start from
  direction: ExtractedWord['direction']
): Omit<ExtractedWord, 'isMainWord'> {
  /* Extract words in a specific direction (horizontal or vertical) */
  const extractedTiles: ExtractedWord['tiles'] = []
  let word: string = ''

  if (direction === 'HORIZONTAL') {
    // Extact all the words horizontally
    // The row will be constant but the cols will be changing. I move right untill null, then move left until null. Then combine the tiles found in both directions to find the full horizontal word formed. This is because the start positon might be in the middle of a word. The tile in the start position itself is not included but added manually to the end of the returned tiles
    const startPosition: { row: number; col: number } = {
      row: sortedTiles[startPositionIndex].row,
      col: sortedTiles[startPositionIndex].col,
    }
    const constantRow: number = startPosition.row
    //console.log(startPosition)
    // Move Right untill null, i.e increasing column
    // The <=14 keeps it within the board limit, lim->14
    let changingColRight: number = startPosition.col + 1 // Start from the next col just after the starting column and move rightwards
    const rightTiles: ExtractedWord['tiles'] = []
    let suffix: string = '' // Words that form after the tile letter
    while (changingColRight <= 14) {
      const tile: Tile | null =
        board[constantRow - 1][changingColRight - 1].currentTile
      if (tile === null) {
        // Break since that is the end of the word
        break
      }
      //console.log('Tiles right', tile)
      // Add to the end
      suffix = suffix + tile.letter
      rightTiles.push({
        tile: tile,
        row: constantRow,
        col: changingColRight,
        isNew: sortedTiles.some(
          (t) =>
            t.tile.id === tile.id &&
            t.row === constantRow &&
            t.col === changingColRight
        ),
      })
      changingColRight++ // Increase the column by 1
    }

    // Move Left untill null, i.e decreasing column
    // The >=0 keeps it within the board limit, lim->0
    let changingColLeft: number = startPosition.col - 1 // Start from the col just before the starting column and move leftwards
    const leftTiles: ExtractedWord['tiles'] = []
    let prefix: string = '' // Words that form before the tile letter
    while (changingColLeft >= 0) {
      const tile: Tile | null =
        board[constantRow - 1][changingColLeft - 1].currentTile
      if (tile === null) {
        // Break since that is the end of the word
        break
      }

      // Add to the begining
      prefix = tile.letter + prefix
      leftTiles.unshift({
        tile: tile,
        row: constantRow,
        col: changingColLeft,
        isNew: sortedTiles.some(
          (t) =>
            t.tile.id === tile.id &&
            t.row === constantRow &&
            t.col === changingColLeft
        ),
      })
      changingColLeft-- // Decrease the column by 1
    }
    //console.log('prefix: ', prefix)
    //console.log('suffix: ', suffix)
    word = prefix + sortedTiles[startPositionIndex].tile.letter + suffix
    // Combine the left tiles, the starting tile and the right tiles
    extractedTiles.push(
      ...leftTiles,
      {
        tile: sortedTiles[startPositionIndex].tile,
        row: constantRow,
        col: startPosition.col,
        isNew: true, // Since it is from the newly placed tiles
      },
      ...rightTiles
    )
  } else {
    // Extact all the words vertically
    const startPosition: { row: number; col: number } = {
      row: sortedTiles[startPositionIndex].row,
      col: sortedTiles[startPositionIndex].col,
    }
    const constantCol: number = startPosition.col
    //console.log(startPosition)
    // Move Down untill null, i.e increasing rows
    // The <=14 keeps it within the board limit, lim->14
    let changingRowDown: number = startPosition.row + 1 // Start from the next row just below the starting row and move downwards
    const downTiles: ExtractedWord['tiles'] = []
    let suffix: string = '' // Words that form after the tile letter
    while (changingRowDown <= 14) {
      const tile: Tile | null =
        board[changingRowDown - 1][constantCol - 1].currentTile
      if (tile === null) {
        // Break since that is the end of the word
        break
      }

      // Add to the end
      suffix = suffix + tile.letter
      downTiles.push({
        tile: tile,
        row: changingRowDown,
        col: constantCol,
        isNew: sortedTiles.some(
          (t) =>
            t.tile.id === tile.id &&
            t.row === changingRowDown &&
            t.col === constantCol
        ),
      })
      changingRowDown++ // Increase the row by 1
    }

    // Move Up untill null, i.e decreasing rows
    // The >=0 keeps it within the board limit, lim->0
    let changingRowUp: number = startPosition.row - 1 // Start from the col just above the starting row and move upwards
    const upTiles: ExtractedWord['tiles'] = []
    let prefix: string = '' // Words that form before the tile letter
    while (changingRowUp >= 0) {
      const tile: Tile | null =
        board[changingRowUp - 1][constantCol - 1].currentTile
      if (tile === null) {
        // Break since that is the end of the word
        break
      }
      //console.log('Tile up', tile)

      // Add to the begining
      prefix = tile.letter + prefix
      upTiles.unshift({
        tile: tile,
        row: changingRowUp,
        col: constantCol,
        isNew: sortedTiles.some(
          (t) =>
            t.tile.id === tile.id &&
            t.row === changingRowUp &&
            t.col === constantCol
        ),
      })
      changingRowUp-- // Decrease the row by 1
    }
    //console.log('prefix: ', prefix)
    //console.log('suffix: ', suffix)
    word = prefix + sortedTiles[startPositionIndex].tile.letter + suffix
    // Combine the left tiles, the starting tile and the right tiles
    extractedTiles.push(
      ...upTiles,
      {
        tile: sortedTiles[startPositionIndex].tile,
        row: startPosition.row,
        col: startPosition.col,
        isNew: true, // Since it is from the newly placed tiles
      },
      ...downTiles
    )
  }

  return {
    word: word,
    tiles: extractedTiles,
    direction: direction,
  }
}

export  default function extractWordsFromBoard(
  board: BoardCell[][],
  tilesPlaced: TileWithPosition[],
  isFirstMove: boolean
): ExtractedWord[] {
  /* Extract all words formed on the board after placing the tiles */

  const extractedWords: ExtractedWord[] = []
  if (tilesPlaced.length === 0) return []

  if (tilesPlaced.length === 1) {
    // If only one tile is placed, extract both horizontal and vertical words
    // There are only two possible words formed and are both main words
    const horizontalWord = extractWordInDirection(
      board,
      tilesPlaced,
      0,
      'HORIZONTAL'
    )
    if (horizontalWord.word.length > 1) {
      // Only add if the word length is greater than 1
      extractedWords.push({ ...horizontalWord, isMainWord: true })
    }
    const verticalWord = extractWordInDirection(
      board,
      tilesPlaced,
      0,
      'VERTICAL'
    )
    if (verticalWord.word.length > 1){
      // Only add if the word length is greater than 1
      extractedWords.push({ ...verticalWord, isMainWord: true })
    }
  } else {
    // More than one tile is placed
    tilesPlaced.sort((a, b) => {
      if (a.row !== b.row) return a.row - b.row // Sort by row first
      return a.col - b.col // Then by column
    })
    const rowSet: Set<number> = new Set<number>() // Sets don't allow duplicate values
    const colSet: Set<number> = new Set<number>()
    tilesPlaced.forEach((tile) => {
      rowSet.add(tile.row)
      colSet.add(tile.col)
    })

    const isMainWordHorizontal: boolean = rowSet.size === 1
    const isMainWordVertical: boolean = colSet.size === 1
    const mainDirection = isMainWordHorizontal ? 'HORIZONTAL' : 'VERTICAL'
    const secondaryDirection = isMainWordVertical ? 'HORIZONTAL' : 'VERTICAL'

    // Extract main word
    const startPosIndexForMainWord = 0 // Since tilesPlaced is sorted, the first tile is at index 0
    const mainWordObj: ExtractedWord = {
      ...extractWordInDirection(
        board,
        tilesPlaced,
        startPosIndexForMainWord,
        mainDirection
      ),
      isMainWord: true,
    }
    extractedWords.push(mainWordObj)
    if (isFirstMove) {
      // Short circuit on the first move since there can't be any secondary words
      return extractedWords
    }

    // Extract secondary words formed by each tile placed by checking the perpendicular direction to the main word

    // Start looping from the second tile, because the first one has already been done
    for (let i = 0; i < tilesPlaced.length; i++) {
      const startposIndexForSecWord = i // The index of the tile
      const secondaryWord: ExtractedWord = {
        ...extractWordInDirection(
          board,
          tilesPlaced,
          startposIndexForSecWord,
          secondaryDirection
        ),
        isMainWord: false
      }
      if (secondaryWord.word.length > 1) {
        // Words formed must be more than one letter
        extractedWords.push(secondaryWord)
      }
    }
  }

  return extractedWords
}