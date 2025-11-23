import { Bot, Computer, UsersRound } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const letters = [
    { letter: 'S', value: 1 },
    { letter: 'C', value: 3 },
    { letter: 'R', value: 1 },
    { letter: 'A', value: 1 },
    { letter: 'B', value: 3 },
    { letter: 'B', value: 3 },
    { letter: 'L', value: 1 },
    { letter: 'E', value: 1 },
  ]
  return (
    <main className="flex flex-col justify-center items-center py-25">
      <div className="flex flex-row justify-center items-center">
        {letters.map((letterObj, index) => {
          return (
            <div
              key={index}
              className="relative w-10 h-10 sm:w-15 sm:h-15 rounded-sm shadow-2xl bg-accent me-1 hover:bg-accent/80"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl sm:text-4xl font-bold text-primary">
                  {letterObj.letter}
                </span>
              </div>

              <div className="absolute bottom-1 right-1 sm:right-1.5">
                <span className="text-[0.5rem] sm:text-[0.8rem] font-semibold text-neutral">
                  {letterObj.value}
                </span>
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-5  w-10/12 md:w-8/12 lg:w-6/12">
        <p className="text-md text-base-content/80 text-center">
          The classic word game, reimagined for the web. Play solo against smart
          AI, or challenge friends in real-time matches.
        </p>
        <Link href={'/play/local'}>
          <div className="btn btn-primary btn-lg w-full mt-5">
            <Computer />
            Local Multiplayer (Pass & Play)
          </div>
        </Link>
        <Link href={'/play/ai'}>
          <div className="btn btn-primary btn-lg w-full mt-5">
            <Bot />
            Play against AI
          </div>
        </Link>
        <div className="btn btn-secondary btn-lg w-full mt-5">
          <UsersRound />
          Online Multiplayer
        </div>
      </div>
    </main>
  )
}
