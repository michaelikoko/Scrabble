interface GameControlsProps {
  submitWord: () => void
  isTileOnBoard: boolean
  passTurn: () => void
  swapTiles: () => void 
  forfeit: () => void
}

export function GameControls({ submitWord, isTileOnBoard, passTurn, swapTiles, forfeit }: GameControlsProps) {
  return (
    <div className="mt-2 p-2 bg-base-300 rounded-lg shadow-lg flex flex-row justify-around items-center gap-1">
      <button type="button" className="btn btn-secondary btn-md btn-soft" onClick={swapTiles}>
        <span>Swap</span>
      </button>
      <button type="button" className="btn btn-primary btn-md grow disabled:bg-primary/75 disabled:text-primary-content/50" onClick={submitWord} disabled={isTileOnBoard===false}>
        <span>Submit</span>
      </button>
      <button type="button" className="btn btn-accent btn-soft btn-md" onClick={passTurn}>
        <span>Pass</span>
      </button>
      <button type="button" className="btn btn-secondary btn-md" onClick={forfeit}>
        <span>Forfeit</span>
      </button>
    </div>
  )
}
