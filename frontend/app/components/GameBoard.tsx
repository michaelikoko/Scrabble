'use client'
import { Star } from 'lucide-react'
import { BoardCell } from '../types'

interface GameBoardProps {
  squares: BoardCell[][]
  onCellClick: (row: number, col: number) => void
}

export default function GameBoard({ squares, onCellClick }: GameBoardProps) {
  return (
    <div className="bg-base-300 rounded-lg shadow-lg p-2">
      <div className="flex gap-1 mb-1 ml-8">
        {'ABCDEFGHIJKLMNO'.split('').map((letter, i) => (
          <div
            key={i}
            className="w-5 h-5 sm:h-6 sm:w-6 flex items-center justify-center text-xs font-semibold text-base-content"
          >
            {letter}
          </div>
        ))}
      </div>
      <div className="space-y-1">
        {squares.map((row, rowIndex) => {
          return (
            <div key={rowIndex} className="flex gap-1">
              <div className="w-5 h-5 sm:h-6 sm:w-6 flex items-center justify-center text-xs font-semibold text-base-content mr-1">
                {rowIndex + 1}
              </div>
              {row.map((cell, colIndex) => {
                return (
                  <div
                    className={`${
                      cell.currentTile ? 'bg-accent' : cell.type.color
                    } w-5 h-5 sm:h-6 sm:w-6  flex items-center justify-center rounded border-0 shadow-sm cursor-pointer hover:border-2 hover:border-primary`}
                    key={colIndex}
                    onClick={() => {
                      if (cell.currentTile === null) {
                        onCellClick(cell.row, cell.col)
                      }
                    }}
                  >
                    {
                      <span
                        className={`text-xs text-neutral font-semibold text-center ${cell.type.color}`}
                      >
                        {cell.currentTile !== null ? (
                          /* Board cell has a tile */
                            <div className="h-full w-full flex justify-center items-center bg-accent">
                              <span className="text-[0.8rem] sm:text-[1rem] font-bold text-neutral">
                                {cell.currentTile.letter}
                              </span>
                              <span className="text-[0.3rem] sm:text-[0.5rem] font-bold text-neutral self-end">
                                {cell.currentTile.value}
                              </span>
                            </div>
                        ) : /* Board cell does not have a tile */
                        cell.type.text === 'CS' ? (
                          <Star className="w-4 h-4 text-neutral/50" />
                        ) : (
                          <span className="text-[0.5rem]">
                            {cell.type.text}
                          </span>
                        )}
                      </span>
                    }
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
