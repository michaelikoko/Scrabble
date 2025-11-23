import { ArrowDown, Shuffle } from 'lucide-react'
import { Tile } from '../types'

interface GameRackProps {
  tiles: Tile[]
  shuffleTiles: () => void
  returnTilesToRack: () => void
  toggleSelectedTile: (tileId: Tile['id']) => void
  selectedTile: Tile['id'] | undefined
  areTherePendingTiles: boolean
}

export default function GameRack({
  tiles,
  selectedTile,
  shuffleTiles,
  returnTilesToRack,
  toggleSelectedTile,
  areTherePendingTiles
}: GameRackProps) {
  return (
    <div className="mt-2 p-2 bg-base-300 rounded-lg shadow-lg flex flex-row justify-around items-center">
      <div
        className="btn btn-secondary btn-md btn-ghost"
        onClick={shuffleTiles}
      >
        <Shuffle />
      </div>
      <div className="flex flex-row grow mx-2">
        {tiles.map((tile, index) => {
          return (
            <div
              key={index}
              className={`cursor-pointer w-5 h-5 sm:h-6 sm:w-6 rounded-sm shadow-2xl bg-accent me-2 ${
                tile.id === selectedTile &&
                'border-2 border-secondary bg-accent/75'
              } transition duration-300 hover:scale-110`}
              onClick={() => toggleSelectedTile(tile.id)}
            >
              <div className="h-full w-full flex justify-center items-center">
                <span className="text-[0.8rem] sm:text-[1rem] font-bold text-neutral">
                  {tile.letter}
                </span>
                <span className="text-[0.3rem] sm:text-[0.5rem] font-bold text-neutral self-end">
                  {tile.value}
                </span>
              </div>
            </div>
          )
        })}
      </div>
      <button
        className="btn btn-secondary btn-md btn-ghost"
        onClick={returnTilesToRack}
        type='button'
        disabled={areTherePendingTiles === false}
      >
        <ArrowDown />
        {''}
      </button>
    </div>
  )
}
