'use client'

interface WinnerModalProps {
    winner: 'USER' | 'OPPONENT' | 'TIE'
    userScore: number
    opponentScore: number
    userDiasplayName?: string
    opponentDisplayName?: string
    onPlayAgain: () => void
    onGoHome: () => void
}

export default function WinnerModal({
    winner,
    userScore,
    opponentScore,
    onPlayAgain,
    onGoHome,
    userDiasplayName,
    opponentDisplayName
}: WinnerModalProps) {

    const getWinnerText = () => {
        if (winner === 'USER') return ` ${userDiasplayName ? userDiasplayName : 'You'} Wins!`
        if (winner === 'OPPONENT') return `${opponentDisplayName ? opponentDisplayName : 'Opponent'} Wins!`
        return "It's a Tie!"
    }

    const getWinnerColor = () => {
        if (winner === 'USER') return 'text-success'
        if (winner === 'OPPONENT') return 'text-error'
        return 'text-warning'
    }

    return (
        <dialog id="winner_modal" className="modal">
            <div className="modal-box max-w-md">
                {/* Non-dismissable - no close button */}

                <div className="text-center">
                    <h3 className={`font-bold text-2xl sm:text-3xl mb-6 ${getWinnerColor()}`}>
                        {getWinnerText()}
                    </h3>

                    <div className="space-y-4 mb-8">
                        <div className="bg-base-200 p-4 rounded-lg">
                            <p className="text-sm text-base-content/70 mb-1">
                            {userDiasplayName ? userDiasplayName : 'Your'} Score
                            </p>
                            <p className="text-3xl font-bold text-primary">{userScore}</p>
                        </div>

                        <div className="bg-base-200 p-4 rounded-lg">
                            <p className="text-sm text-base-content/70 mb-1">
                            {opponentDisplayName ? opponentDisplayName : 'Opponent'} Score
                            </p>
                            <p className="text-3xl font-bold text-secondary">{opponentScore}</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                            onClick={onPlayAgain}
                            className="btn btn-primary flex-1"
                        >
                            Play Again
                        </button>
                        <button
                            onClick={onGoHome}
                            className="btn btn-outline flex-1"
                        >
                            Go to Home
                        </button>
                    </div>
                </div>
            </div>
        </dialog>
    )
}