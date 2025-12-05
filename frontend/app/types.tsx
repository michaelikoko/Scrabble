export const TripleWord = {
  color: 'bg-[#ff6b6b]' as const,
  text: 'TW',
  positions: ['1,1', '1,8', '1,15', '8,1', '8,15', '15,1', '15,8', '15,15'],
  multiplier: 3,
}

export const DoubleWord = {
  color: 'bg-[#ffb3ba]' as const,
  text: 'DW',
  positions: [
    '2,2', '2,14',
    '3,3', '3,13',
    '4,4', '4,12',
    '5,5', '5,11',
    '11,5', '11,11',
    '12,4', '12,12',
    '13,3', '13,13',
    '14,2', '14,14',
  ],
  multiplier: 2,
}

export const DoubleLetter = {
  color: 'bg-[#b3d9ff]' as const,
  text: 'DL',
  positions: [
    '1,4', '1,12',
    '3,7', '3,9',
    '4,1', '4,15', '4,8',
    '7,3', '7,13', '7,7', '7,9',
    '8,4', '8,12',
    '9,3', '9,13', '9,7', '9,9',
    '12,1', '12,15', '12,8',
    '13,7', '13,9',
    '15,4', '15,12',
  ],
  multiplier: 2,
}

export const TripleLetter = {
  color: 'bg-[#0066CC]' as const,
  text: 'TL',
  positions: [
    '2,6', '2,10',
    '6,2', '6,6', '6,10', '6,14',
    '10,2', '10,6', '10,10', '10,14',
    '14,6', '14,10',
  ],
  multiplier: 3,
}

export const NormalLetter = {
  color: 'bg-zinc-400' as const,
  text: '',
  positions: ['1,1', '1,8', '1,15', '8,1', '8,15', '15,1', '15,8', '15,15'],
  multiplier: 1,
}

export const CenterStar = {
  color: 'bg-[#ffb3ba]' as const,
  text: 'CS',
  centerStar: ['8,8'],
  multiplier: 2,
}

export type TripleWordType = typeof TripleWord
export type DoubleWordType = typeof DoubleWord
export type CenterStarType = typeof CenterStar
export type DoubleLetterType = typeof DoubleLetter
export type TripleLetterType = typeof TripleLetter
export type NormalLetterType = typeof NormalLetter

export interface Tile {
  letter: string
  value: number
  id: string
}

export interface BoardCell {
  type:
  | TripleWordType
  | DoubleWordType
  | DoubleLetterType
  | TripleLetterType
  | CenterStarType
  | NormalLetterType
  row: number
  col: number
  currentTile: Tile | null
}

export interface TileWithPosition {
  row: number
  col: number
  tile: Tile
}

export interface ExtractedWordTile extends TileWithPosition {
  isNew: boolean
}

export interface ExtractedWord {
  word: string
  tiles: ExtractedWordTile[]
  direction: 'HORIZONTAL' | 'VERTICAL'
  isMainWord: boolean
}

export type CurrentTurn = 'USER' | 'OPPONENT'

export interface GameState {
  squares: BoardCell[][]
  userTiles: Tile[]
  opponentTiles: Tile[]
  tileBag: Tile[]
  userScore: number
  opponentScore: number
  isFirstMove: boolean
  currentTurn: CurrentTurn
  pendingTiles: TileWithPosition[]
  consecutivePasses: number
  gameOver: boolean
  winner: 'USER' | 'OPPONENT' | 'TIE' | null
}
