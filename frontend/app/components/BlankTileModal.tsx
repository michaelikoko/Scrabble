'use client'
import { useState } from "react";

interface BlankTileModalProps {
  changleBlankTileLetter: (letter: string) => void
}

export default function BlankTileModal({ changleBlankTileLetter }: BlankTileModalProps) {
    const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => {
    return { letter, value: 0 }
    })
  const [selectedLetter, setSelectedLetter] = useState('');

  return (
    <dialog id="blank_tile_modal" className="modal">
      <div className="modal-box max-w-2xl">
        <button 
        type="button"
          onClick={() => {
            setSelectedLetter('')
            const modal = document.getElementById('blank_tile_modal') as HTMLDialogElement
            modal.close()
          }}
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        >
          ✕
        </button>
        
        <h3 className="font-bold text-lg mb-4">Choose a Letter for Blank Tile</h3>
        
        <div className="flex flex-wrap gap-1 mb-6 justify-start">
          {LETTERS.map((tile) => (
            <div
              key={tile.letter}
              onClick={() => setSelectedLetter(tile.letter)}
              className={`
                h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 bg-accent rounded cursor-pointer
                hover:shadow-lg transition-all
                ${selectedLetter === tile.letter ? 'ring-4 ring-primary' : ''}
              `}
            >
              <div className="h-full w-full flex justify-center items-center">
                <span className="text-[0.8rem] sm:text-[0.9rem] md:text-[1rem] font-bold text-neutral">
                  {tile.letter}
                </span>
                <span className="text-[0.4rem] sm:text-[0.45rem] md:text-[0.5rem] font-bold text-neutral self-end">
                  {tile.value}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => {
              if (selectedLetter) {
                changleBlankTileLetter(selectedLetter) 
                setSelectedLetter('')
                const modal = document.getElementById('blank_tile_modal') as HTMLDialogElement    
                modal.close()
              }
            }}
            disabled={!selectedLetter}
            className="btn btn-primary"
          >
            Confirm Selection
          </button>
        </div>
      </div>
    </dialog>
  );
}