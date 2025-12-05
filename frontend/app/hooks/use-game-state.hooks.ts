'use client'
import { useEffect, useState } from "react"
import { BoardCell, CurrentTurn, Tile, TileWithPosition } from "../types"
import generateGameGrid from "../utils/generate-game-grid"
import shuffleAndDrawTiles from "../utils/shuffle-and-draw-tiles"
import validateTilePlacement from "../utils/validate-tile-placement"
import extractWordsFromBoard from "../utils/extract-words-from-board"
import allTiles from "../utils/all-tiles"
import { calculateScore } from "../utils/calculate-score"
import { isBlankTile } from "../utils/misc"
import { validateWords } from "../actions/dictionary"
import { toast } from 'react-hot-toast'

export default function useGameState() {
    // STATE DEFINTIONS --> Use a state library later
    const [squares, setSquares] = useState<BoardCell[][]>(generateGameGrid()) // Game board state
    const [tileBag, setTileBag] = useState<Tile[]>([])
    const [userTiles, setUserTiles] = useState<Tile[]>([])
    const [opponentTiles, setOpponentTiles] = useState<Tile[]>([])

    const [userScore, setUserScore] = useState<number>(0)
    const [opponentScore, setOpponentScore] = useState<number>(0)

    const [isValidatingWords, setIsValidatingWords] = useState<boolean>(false)
    const [isRetrievingState, setIsRetrievingState] = useState<boolean>(false)

    // I MIGHT CHANGE FROM USING THIS TO CREATING AN ARRAY THAT HAS HISTORY OF MOVES AND CHECKING THE LENGTH INSTEAD
    const [isFirstMove, setIsFirstMove] = useState<boolean>(true)

    const [selectedTile, setSelectedTile] = useState<Tile['id']>() // Currently selected tile by the user
    const [pendingTiles, setPendingTiles] = useState<TileWithPosition[]>([]) // Tiles placed on the board but not yet confirmed

    const [currentTurn, setCurrentTurn] = useState<CurrentTurn>('USER') // Current turn state - RANDOMIZE THE INITIAL TURN LATER

    // Toasts
    const errorNotify = (message: string) => toast.error(message)
    const successNotify = (message: string) => toast.success(message)
    const infoNotify = (message: string) => toast(message)

    useEffect(() => {
        // Initialize tile bag and draw initial user tiles
        // Make sure every state of the game is reset here
        setIsRetrievingState(true)

        setTimeout(() => {
            const savedState = loadGameStateFromLocalStorage()
            if (savedState) {
                infoNotify('Saved game state found')

                setSquares(savedState.squares)
                setUserTiles(savedState.userTiles)
                setOpponentTiles(savedState.opponentTiles)
                setTileBag(savedState.tileBag)
                setUserScore(savedState.userScore)
                setOpponentScore(savedState.opponentScore)
                setIsFirstMove(savedState.isFirstMove)
                setCurrentTurn(savedState.currentTurn)
                setPendingTiles(savedState.pendingTiles)
            } else {
                infoNotify('No saved game state found, starting a new game.')

                const { drawnTiles: initialDrawnTiles, remainingTileBag: initialTileBag } = shuffleAndDrawTiles(allTiles, 14) // Draw initial 7 tiles for user
                setTileBag(initialTileBag)
                setUserTiles(initialDrawnTiles.slice(0, 7))
                setOpponentTiles(initialDrawnTiles.slice(7, 14))
                setSquares(generateGameGrid())
                setUserScore(0)
                setOpponentScore(0)
                setIsFirstMove(true)
                setCurrentTurn('USER')
                setPendingTiles([])
            }
            setIsRetrievingState(false)
        }, 100) // Ensure loading state is visible
    }, [])

    useEffect(() => {
        function saveGameStateToLocalStorage() {
            /* Save the current game state to local storage */
            const gameState = {
                squares,
                userTiles,
                opponentTiles,
                tileBag,
                userScore,
                opponentScore,
                isFirstMove,
                currentTurn,
                pendingTiles
            }
            console.log("Saving game state:", gameState)
            if (opponentScore + userScore === 0 && isFirstMove && pendingTiles.length === 0 && tileBag.length === 0 && opponentTiles.length === 0 && userTiles.length === 0) {
                console.log("Initial game state, not saving.")
                //localStorage.removeItem('scrabbleGameState')
                return
            }
            localStorage.setItem('scrabbleGameState', JSON.stringify(gameState))
        }
        saveGameStateToLocalStorage()
    }, [currentTurn, userScore, opponentScore, squares, tileBag, userTiles, opponentTiles, pendingTiles, isFirstMove])



    function loadGameStateFromLocalStorage() {
        /* Load the game state from local storage */
        const savedState = localStorage.getItem('scrabbleGameState')
        return savedState ? JSON.parse(savedState) : null
    }

    // FUNCTIONS TO MANAGE GAME STATE
    function drawNextTiles(count: number) {
        /* Draw tiles from the tile bag to the user's rack */
        if (tileBag.length === 0) return
        const { drawnTiles, remainingTileBag } = shuffleAndDrawTiles(tileBag, count)
        setTileBag(remainingTileBag)
        if (currentTurn === 'USER') {
            setUserTiles((prevUserTiles) => [...prevUserTiles, ...drawnTiles])
        } else {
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
            tileIndex = userTiles.findIndex((tile) => tile.id === selectedTile)
        } else {
            tileIndex = opponentTiles.findIndex((tile) => tile.id === selectedTile)
        }
        if (tileIndex === -1) return

        let tileToPlace: Tile
        if (currentTurn === 'USER') {
            tileToPlace = userTiles[tileIndex]
        } else {
            tileToPlace = opponentTiles[tileIndex]
        }
        if (tileToPlace.letter === '') return // Blank tile without a selected letter

        setPendingTiles((prevPendingTiles) => [
            ...prevPendingTiles,
            { row: selectedRow, col: selectedCol, tile: tileToPlace },
        ])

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

        setSelectedTile(undefined)

        // Remove the tile from the user rack - based on the turn
        if (currentTurn === 'USER') {
            setUserTiles((prevUserTiles) => {
                return prevUserTiles.filter((tile) => tile.id !== tileToPlace.id)
            })
        } else {
            setOpponentTiles((prevOpponentTiles) => {
                return prevOpponentTiles.filter((tile) => tile.id !== tileToPlace.id)
            })
        }
    }

    function handleShuffleTiles() {
        /* Shuffle the tiles based on the current turn*/
        infoNotify('Shuffling tiles')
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
            setUserTiles((prevUserTiles) => {
                const returnedTiles = pendingTiles.map((pt) => {
                    if (isBlankTile(pt.tile.id)) {
                        // Reset blank tile letter
                        return {
                            letter: '',
                            value: 0,
                            id: pt.tile.id
                        }
                    }
                    return pt.tile
                })
                return [...prevUserTiles, ...returnedTiles]
            })

        } else {
            setOpponentTiles((prevOpponentTiles) => {
                const returnedTiles = pendingTiles.map((pt) => {
                    if (isBlankTile(pt.tile.id)) {
                        // Reset blank tile letter
                        return {
                            letter: '',
                            value: 0,
                            id: pt.tile.id
                        }
                    }
                    return pt.tile
                })
                return [...prevOpponentTiles, ...returnedTiles]
            })

        }

        setPendingTiles([])
    }

    function handlePassTurn() {
        /* Handle passing the turn without making a move */
        infoNotify('Passing turn to opponent')
        handleReturnTilesToRack()
        changeTurn()
    }

    function handleSwapTiles() {
        /* Swap user tiles and change turn 
        - Return tiles to bag
        - Draw new tiles
        - change turn
        Currently I swap all tiles. Later, allow user to select which tiles to swap
        */
        infoNotify('Swapping tiles and passing turn')
        if (currentTurn === 'USER') {
            const tilesToSwap = userTiles.map(tile => {
                // Reset blank tiles to have no letter
                if (isBlankTile(tile.id)) {
                    return {
                        letter: '',
                        value: 0,
                        id: tile.id
                    }
                }
                return tile
            })
            const { drawnTiles, remainingTileBag } = shuffleAndDrawTiles(tileBag, tilesToSwap.length)
            setTileBag([...remainingTileBag, ...tilesToSwap])
            setUserTiles(drawnTiles)
        } else {
            const tilesToSwap = opponentTiles.map(tile => {
                // Reset blank tiles to have no letter
                if (isBlankTile(tile.id)) {
                    return {
                        letter: '',
                        value: 0,
                        id: tile.id
                    }
                }
                return tile
            })
            const { drawnTiles, remainingTileBag } = shuffleAndDrawTiles(tileBag, tilesToSwap.length)
            setTileBag([...remainingTileBag, ...tilesToSwap])
            setOpponentTiles(drawnTiles)
        }
        changeTurn()
    }

    async function handleSubmitWord() {
        try {
            setIsValidatingWords(true)
            const isPlacementValid: boolean = validateTilePlacement(squares, pendingTiles, isFirstMove)

            if (!isPlacementValid) throw new Error('Tile placement is invalid according to game rules.')
            //alert('Tile placement is valid!')

            //console.log('extracting tiles')
            const extractedWords = extractWordsFromBoard(squares, pendingTiles, isFirstMove)
            //console.log('Extracted Words:', extractedWords)

            // Dictionary validation

            const { invalidWords, isValid, validWords } = await validateWords(extractedWords.map(w => w.word))
            if (!isValid) throw new Error(`The following words are invalid: ${invalidWords.join(', ')}`);

            successNotify(`All words are valid!: ${validWords.join(', ')}`)

            //toast.success(`All words are played: ${extractedWords.map(w => w.word).join(', ')}`)
            //alert(`All words are valid: ${validWords.join(', ')}`)

            let score = extractedWords.reduce((total, word) => total + calculateScore(word), 0)
            //console.log('Score for this turn:', score)

            if (currentTurn === 'USER') {
                if (pendingTiles.length === 7) {
                    //console.log('BINGO')
                    score += 50
                    successNotify('BINGO! 50 bonus points awarded!')
                }
                setUserScore((prevScore) => prevScore + score)
            }
            else {
                if (pendingTiles.length === 7) {
                    //console.log('BINGO')
                    score += 50
                    successNotify('BINGO! 50 bonus points awarded!')
                }
                setOpponentScore((prevScore) => prevScore + score)
            }


            if (isFirstMove) setIsFirstMove(false)
            drawNextTiles(pendingTiles.length)
            setPendingTiles([])
            changeTurn()

        } catch (error) {
            console.log(error)
            if (error instanceof Error) {
                errorNotify(error.message)
            } else {
                errorNotify('Something went wrong during tile placement validation')
            }
            //errorNotify('You will lose your turn.')
            //handleReturnTilesToRack()
            //changeTurn()
            //console.error('Unknown error during tile placement validation')
        } finally {
            setIsValidatingWords(false)
        }
    }


    function changeSelectedLetterForBlankTile(letter: string) {
        /* Change the selected letter for a blank tile currently selected */
        console.log('Changing letter for tile:', selectedTile, 'to letter:', letter)
        if (!selectedTile) return
        if (!isBlankTile(selectedTile)) return
        let tileToChange: Tile
        console.log('Current turn:', currentTurn)
        if (currentTurn === 'USER') {
            setUserTiles((prevUserTiles) => {
                const newUserTiles = prevUserTiles.map((tile) => {
                    if (tile.id === selectedTile) {
                        tileToChange = { ...tile, letter: letter }
                        console.log(tileToChange)
                        return tileToChange
                    } else {
                        return tile
                    }
                })
                return newUserTiles
            })
        } else {
            setOpponentTiles((prevOpponentTiles) => {
                const newOpponentTiles = prevOpponentTiles.map((tile) => {
                    if (tile.id === selectedTile) {
                        tileToChange = { ...tile, letter: letter }
                        console.log(tileToChange)
                        return tileToChange
                    } else {
                        return tile
                    }
                })
                return newOpponentTiles
            })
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
            opponentScore,
            isValidatingWords,
            isRetrievingState
        },
        gameHandlers: {
            handlePlaceTileOnBoard,
            handleShuffleTiles,
            handleToggleSelectedTile,
            handleReturnTilesToRack,
            drawNextTiles,
            handleSubmitWord,
            handlePassTurn,
            handleSwapTiles,
            changeSelectedLetterForBlankTile
        }
    }
}