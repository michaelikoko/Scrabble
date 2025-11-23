interface GameControlsProps {
  submitWord: () => void
  isTileOnBoard: boolean
  passTurn: () => void
}

export function GameControls({ submitWord, isTileOnBoard, passTurn }: GameControlsProps) {
  return (
    <div className="mt-2 p-2 bg-base-300 rounded-lg shadow-lg flex flex-row justify-around items-center gap-1">
      <div className="btn btn-secondary btn-md btn-soft">
        <span>Swap</span>
      </div>
      <button type="button" className="btn btn-primary btn-md grow disabled:bg-primary/75 disabled:text-primary-content/50" onClick={submitWord} disabled={isTileOnBoard===false}>
        <span>Submit</span>
      </button>
      <button type="button" className="btn btn-accent btn-soft btn-md" onClick={passTurn}>
        <span>Pass</span>
      </button>
      <div className="btn btn-secondary btn-md">
        <span>Quit</span>
      </div>
    </div>
  )
}
