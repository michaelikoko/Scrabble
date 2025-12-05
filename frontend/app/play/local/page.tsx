'use client'
import {
  GameInfoAndScoreboardLarge,
  GameInfoSmall,
  ScoreboardSmall,
} from '../../components/GameInfoAndScoreboard'
import GameBoard from '../../components/GameBoard'
import GameRack from '../../components/GameRack'
import { GameControls } from '../../components/GameControls'
import useGameState from '../../hooks/use-game-state.hooks'
import { Toaster } from 'react-hot-toast'
import Loading from '@/app/components/Loading'

export default function Page() {
  const { gameStates, gameHandlers } = useGameState()

  //console.log('User tiles:', gameStates.userTiles)
  //console.log('Oppoent titles:', gameStates.opponentTiles)

  return (
    <div className="">
      {/*Scoreboard card for small screen sizes */}

      {
        gameStates.isValidatingWords &&
        <Loading text='Validating words...' />
      }
      {
        gameStates.isRetrievingState &&
        <Loading text='Loading game...' />
      }

      <ScoreboardSmall
        userDisplayName="Player 1"
        opponentDisplayName="Player 2"
        currentTurn={gameStates.currentTurn}
        userScore={gameStates.userScore}
        opponentScore={gameStates.opponentScore}
      />
      <div className="flex flex-row  items-start justify-center gap-4">
        <div>
          <GameBoard
            squares={gameStates.squares}
            placeTile={gameHandlers.handlePlaceTileOnBoard}
          />
          <GameRack
            tiles={
              gameStates.currentTurn === 'USER'
                ? gameStates.userTiles
                : gameStates.opponentTiles
            }
            shuffleTiles={gameHandlers.handleShuffleTiles}
            returnTilesToRack={gameHandlers.handleReturnTilesToRack}
            toggleSelectedTile={gameHandlers.handleToggleSelectedTile}
            selectedTile={gameStates.selectedTile}
            areTherePendingTiles={gameStates.pendingTiles.length > 0}
            changleBlankTileLetter={gameHandlers.changeSelectedLetterForBlankTile}
          />
          <GameControls
            submitWord={gameHandlers.handleSubmitWord}
            isTileOnBoard={gameStates.pendingTiles.length > 0}
            passTurn={gameHandlers.handlePassTurn}
            swapTiles={gameHandlers.handleSwapTiles}
          />
        </div>

        <GameInfoAndScoreboardLarge
          tilesNumber={gameStates.tileBag.length}
          userDisplayName="Player 1"
          opponentDisplayName="Player 2"
          currentTurn={gameStates.currentTurn}
          userScore={gameStates.userScore}
          opponentScore={gameStates.opponentScore}
        />
      </div>
      {/**GameInfo card for small screen sizes */}
      <GameInfoSmall tilesNumber={gameStates.tileBag.length} currentTurn={gameStates.currentTurn} />
      <Toaster />
    </div>
  )
}
