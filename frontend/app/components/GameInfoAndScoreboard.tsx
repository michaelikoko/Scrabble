'use client'

import { User, UserRound } from "lucide-react"
import { CurrentTurn } from "../types"

interface GameInfoProps {
  tilesNumber: number,
  userDisplayName?: string,
  opponentDisplayName?: string,
  currentTurn: CurrentTurn,
  userScore: number,
  opponentScore: number
}

export function GameInfoAndScoreboardLarge({
  tilesNumber,
  userDisplayName,
  opponentDisplayName,
  currentTurn,
  userScore,
  opponentScore
}: GameInfoProps) {
  return (
    <>
      {/* Scorebad shown > sm */}
      <div className="sm:flex flex-col grow gap-2 hidden ">
        <div className="card bg-base-300 card-sm shadow-lg">
          <div className="card-body">
            <h2 className="card-title">Scoreboard</h2>
            <div className={`${currentTurn === 'USER' && 'bg-secondary/75'} px-2 py-2 rounded-md flex flex-row justify-center items-center`}>
              <div className="flex flex-col justify-center align-start grow">
                <p className="text-xs text-base-content/75">{
                  userDisplayName ? userDisplayName : 'You'
                }</p>
                <p className="text-lg font-bold">{userScore}</p>
              </div>
              <User className="w-5 h-5" />
            </div>

            <div className={`${currentTurn === 'OPPONENT' && 'bg-secondary/75'}  px-2 py-2 rounded-md flex flex-row justify-center items-center`}>
              <div className="flex flex-col justify-center align-start grow">
                <p className="text-xs text-base-content/75">
                {
                  opponentDisplayName ? opponentDisplayName : 'Opponent'
                }
                </p>
                <p className="text-lg font-bold">{opponentScore}</p>
              </div>
              <UserRound className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Game info > sm */}
        <div className="card  bg-base-300 card-sm shadow-lg">
          <div className="card-body">
            <h2 className="card-title">Game Info</h2>
            <div className="w-full flex flex-row justify-between items-center ">
              <p className="text-start text-base-content/75">Current Turn</p>
              <p className="text-end font-bold">Your Turn</p>
            </div>
            <div className="w-full flex flex-row justify-between items-center">
              <p className="text-start text-base-content/75">Tiles Remaining</p>
              <p className="text-end font-bold">{tilesNumber}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export function GameInfoSmall({tilesNumber, currentTurn}: Omit<GameInfoProps, 'userDisplayName' | 'opponentDisplayName' | 'userScore' | 'opponentScore'>) {
  return (
    <>
      {/* Game info < sm */}
      <div className="card  bg-base-300 card-sm shadow-lg flex sm:hidden my-2">
        <div className="card-body">
          <h2 className="card-title">Game Info</h2>
          <div className="w-full flex flex-row justify-between items-center ">
            <p className="text-start text-base-content/75">Current Turn</p>
            <p className="text-end font-bold">
              {
                currentTurn === 'USER' ? 'Your Turn' : 'Opponent\'s Turn'
              }
            </p>
          </div>
          <div className="w-full flex flex-row justify-between items-center">
            <p className="text-start text-base-content/75">Tiles Remaining</p>
            <p className="text-end font-bold">{tilesNumber}</p>
          </div>
        </div>
      </div>
    </>
  )
}

export function ScoreboardSmall({userDisplayName, opponentDisplayName, currentTurn, userScore, opponentScore}: Omit<GameInfoProps, 'tilesNumber'>) {
    return (
        <>
              {/* Scoreboard shown < sm */}
      <div className="card bg-base-300 card-sm shadow-lg flex items-center sm:hidden w-full my-2">
        <div className="card-body w-full">
          <h2 className="card-title">Scoreboard</h2>
          <div className="flex flex-row items-center justify-center ">
            <div className={`${currentTurn === 'USER' && 'bg-secondary/75'}  px-2 py-2 rounded-md flex flex-row justify-center items-center w-6/12`}>
              <div className="flex flex-col justify-center align-start grow">
                <p className="text-xs text-base-content/75">{userDisplayName ? userDisplayName : 'You'}</p>
                <p className="text-lg font-bold">{userScore}</p>
              </div>
              <User className="w-5 h-5" />
            </div>
            <div className={`${currentTurn === 'OPPONENT' && 'bg-secondary/75'}  px-2 py-2 rounded-md flex flex-row justify-center items-center w-6/12`}>
              <div className="flex flex-col justify-center align-start grow">
                <p className="text-xs text-base-content/75">
                {
                  opponentDisplayName ? opponentDisplayName : 'Opponent'
                  }
                </p>
                <p className="text-lg font-bold">{opponentScore}</p>
              </div>
              <UserRound className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
        </>
    )
}
