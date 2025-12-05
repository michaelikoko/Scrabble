'use client'

interface LoadingProps {
    text?: string
}

export default function Loading({text}: LoadingProps) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs">
        <div className="flex flex-col items-center gap-4">
          <span className="loading loading-infinity loading-xl"></span>

          <p className="text-sm sm:text-base md:text-lg text-white font-medium">
            {text || 'Loading...'}
          </p>
        </div>
      </div>
    )
}