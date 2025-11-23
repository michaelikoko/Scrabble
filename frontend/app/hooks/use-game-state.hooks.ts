'use client'
import { useEffect, useState } from "react"
import { BoardCell, CurrentTurn, Tile, TileWithPosition } from "../types"
import generateGameGrid from "../utils/generate-game-grid"
import shuffleAndDrawTiles from "../utils/shuffle-and-draw-tiles"
import validateTilePlacement from "../utils/validate-tile-placement"
import extractWordsFromBoard from "../utils/extract-words-from-board"
import allTiles from "../utils/all-tiles"
import { calculateScore } from "../utils/calculate-score"

export default function useGameState() {

    // STATE DEFINTIONS --> Use a state library later
    const [squares, setSquares] = useState<BoardCell[][]>(generateGameGrid()) // Game board state
    const [tileBag, setTileBag] = useState<Tile[]>([]) // Tile bag state
    const [userTiles, setUserTiles] = useState<Tile[]>([]) // User's tiles state
    const [opponentTiles, setOpponentTiles] = useState<Tile[]>([]) // Opponent's tiles state

    const [userScore, setUserScore] = useState<number>(0)
    const [opponentScore, setOpponentScore] = useState<number>(0)

    // I MIGHT CHANGE FROM USING THIS TO CREATING AN ARRAY THAT HAS HISTORY OF MOVES AND CHECKING THE LENGTH INSTEAD
    const [isFirstMove, setIsFirstMove] = useState<boolean>(true) // Is it the user's first move 

    const [selectedTile, setSelectedTile] = useState<Tile['id']>() // Currently selected tile by the user
    const [pendingTiles, setPendingTiles] = useState<TileWithPosition[]>([]) // Tiles placed on the board but not yet confirmed

    const [currentTurn, setCurrentTurn] = useState<CurrentTurn>('USER') // Current turn state - RANDOMIZE THE INITIAL TURN LATER

    useEffect(() => {
        // Initialize tile bag and draw initial user tiles
        // Make sure every state of the game is reset here

        const { drawnTiles: initialDrawnTiles, remainingTileBag: initialTileBag } = shuffleAndDrawTiles(allTiles, 14) // Draw initial 7 tiles for user
        setTileBag(initialTileBag)
        setUserTiles(initialDrawnTiles.slice(0, 7))
        setOpponentTiles(initialDrawnTiles.slice(7, 14))
    }, [])


    // FUNCTIONS TO MANAGE GAME STATE
    function drawNextTiles(count: number) {
        /* Draw tiles from the tile bag to the user's rack */
        if (tileBag.length === 0) return // No tiles left to draw
        const { drawnTiles, remainingTileBag } = shuffleAndDrawTiles(tileBag, count)
        setTileBag(remainingTileBag)
        if (currentTurn === 'USER') {
            // draw for the user
            setUserTiles((prevUserTiles) => [...prevUserTiles, ...drawnTiles])
        } else {
            // draw for the opponent
            setOpponentTiles((prevOpponentTiles) => [...prevOpponentTiles, ...drawnTiles])
        }
    }

    function changeTurn() {
        /* Change the current turn from OPPONENT to USER or vice-versa */
        if (currentTurn === 'OPPONENT') setCurrentTurn('USER')
        else setCurrentTurn('OPPONENT')
    }

    function handlePlaceTileOnBoard(selectedRow: number, selectedCol: number) {
        /* Handle placing a tile on the board. It looks for the tile in the selectedTile state in the userTiles array, places it on the board, and updates the state accordingly. Then clears the selected tile and removes it from the user's rack. */

        // LATER - Add switching tiles on the board if a tile is already present

        if (!selectedTile) return // No tile selected

        // Find the tile in user tiles or the opponent tiles based on the current state
        let tileIndex: number;
        if (currentTurn === 'USER') {
            // Find in the user tiles 
            tileIndex = userTiles.findIndex((tile) => tile.id === selectedTile)
        } else {
            // Find in the opponent tiles
            tileIndex = opponentTiles.findIndex((tile) => tile.id === selectedTile)
        }
        if (tileIndex === -1) return

        let tileToPlace: Tile // Tile to be placed on the board
        if (currentTurn === 'USER') {
            tileToPlace = userTiles[tileIndex]
        } else {
            tileToPlace = opponentTiles[tileIndex]
        }

        // Place the tile on the pending tiles
        setPendingTiles((prevPendingTiles) => [
            ...prevPendingTiles,
            { row: selectedRow, col: selectedCol, tile: tileToPlace },
        ])

        // Update the board squares
        setSquares((prevSquares) => {
            const newSquares: BoardCell[][] = prevSquares.map((row) => {
                return row.map((cell) => {
                    if (cell.row === selectedRow && cell.col === selectedCol) {
                        return {
                            currentTile: tileToPlace,
                            row: cell.row,
                            col: cell.col,
                            type: cell.type,
                        }
                    } else {
                        return cell
                    }
                })
            })
            return newSquares
        })

        // Clear selected tile
        setSelectedTile(undefined)

        // Remove the tile from the user rack - based on the turn
        if (currentTurn === 'USER') {
            // Remove the tile from the user rack
            setUserTiles((prevUserTiles) => {
                return prevUserTiles.filter((tile) => tile.id !== tileToPlace.id)
            })
        } else {
            // Remove the tile from the opponent rack
            setOpponentTiles((prevOpponentTiles) => {
                return prevOpponentTiles.filter((tile) => tile.id !== tileToPlace.id)
            })
        }
    }

    function handleShuffleTiles() {
        /* Shuffle the tiles based on the current turn*/
        if (currentTurn === 'USER') {
            const { drawnTiles } = shuffleAndDrawTiles(userTiles, userTiles.length)
            setUserTiles(drawnTiles)
        } else {
            const { drawnTiles } = shuffleAndDrawTiles(opponentTiles, opponentTiles.length)
            setOpponentTiles(drawnTiles)
        }
    }

    function handleToggleSelectedTile(tileId: Tile['id']) {
        /* Toggle the selected tile */
        if (tileId === selectedTile) {
            setSelectedTile(undefined)
        } else {
            setSelectedTile(tileId)
        }
    }

    function handleReturnTilesToRack() {
        /* Return tiles placed on the board back to the user's rack. It removes the pending tiles from the board, it adds the pending tiles back to the user rack, and it clears the pendingTiles array*/
        if (pendingTiles.length === 0) return

        // Remove pending tiles from board
        setSquares((prevSquares) => {
            const newSquares: BoardCell[][] = prevSquares.map((row) => {
                return row.map((cell) => {
                    const isPendingTileHere = pendingTiles.find(
                        (tile) =>
                            cell.currentTile?.id === tile.tile.id &&
                            cell.row === tile.row &&
                            cell.col === tile.col
                    )
                    if (isPendingTileHere) {
                        return {
                            currentTile: null,
                            row: cell.row,
                            col: cell.col,
                            type: cell.type,
                        }
                    } else {
                        return cell
                    }
                })
            })
            return newSquares
        })

        // Return pending tiles to the rack based on the current turn
        if (currentTurn === 'USER') {
            // Return to the user rack
            setUserTiles((prevUserTiles) => {
                const returnedTiles = pendingTiles.map((pt) => pt.tile)
                return [...prevUserTiles, ...returnedTiles]
            })

        } else {
            // Return the opponent rack
            setOpponentTiles((prevOpponentTiles) => {
                const returnedTiles = pendingTiles.map((pt) => pt.tile)
                return [...prevOpponentTiles, ...returnedTiles]
            })

        }

        // Clear pending tiles
        setPendingTiles([])
    }

    function handlePassTurn() {
        /* Handle passing the turn without making a move */
        handleReturnTilesToRack()
        changeTurn()
    }


    function handleSubmitWord() {
        try {
            const isPlacementValid: boolean = validateTilePlacement(squares, pendingTiles, isFirstMove)
            if (!isPlacementValid) throw new Error('Tile placement is invalid according to game rules.')
            alert('Tile placement is valid!')
        
            const extractedWords = extractWordsFromBoard(squares, pendingTiles, isFirstMove)
            console.log('Extracted Words:', extractedWords)
            // Do dictionary validation here later

            const score = extractedWords.reduce((total, word) => total + calculateScore(word), 0)
            console.log('Score for this turn:', score)

            if (currentTurn === 'USER') setUserScore((prevScore) => prevScore + score)
            else setOpponentScore((prevScore) => prevScore + score)

            
            if (isFirstMove) setIsFirstMove(false) // Update first move status
            drawNextTiles(pendingTiles.length) // Draw new tiles for the user
            setPendingTiles([]) // Clear pending tiles
            changeTurn() // Change the turn of who to play
            // Additional logic for scoring can be added here
        } catch (error) {
            if (error instanceof Error) {
                alert(`Invalid tile placement: ${error.message}`)
                return
            }
            console.error('Unknown error during tile placement validation')
        }

    }


    return {
        gameStates: {
            squares,
            tileBag,
            userTiles,
            opponentTiles,
            selectedTile,
            pendingTiles,
            currentTurn,
            userScore,
            opponentScore
        },
        gameHandlers: {
            handlePlaceTileOnBoard,
            handleShuffleTiles,
            handleToggleSelectedTile,
            handleReturnTilesToRack,
            drawNextTiles,
            handleSubmitWord,
            handlePassTurn
        }
    }
}