'use client'
import { BookOpenText, Gamepad2, LogIn, Moon, Puzzle } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function Sidebar({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme()

  function toggleTheme() {
    if (theme === 'dark') setTheme('light')
    else setTheme('dark')
  }

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        {/* Navbar */}
        <nav className="navbar w-full bg-base-100">
          <label
            htmlFor="my-drawer-4"
            aria-label="open sidebar"
            className="btn btn-square btn-ghost"
          >
            {/* Sidebar toggle icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
              className="my-1.5 inline-block size-4"
            >
              <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
              <path d="M9 4v16"></path>
              <path d="M14 10l2 2l-2 2"></path>
            </svg>
          </label>
         {/* <div className="px-4 font-bold">SCRABBLE</div>*/}
        </nav>
        {/* Page content here */}
        <div className="p-4">{children}</div>
      </div>

      <div className="drawer-side is-drawer-close:overflow-visible">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <div className="flex min-h-full flex-col justify-between items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
          {/* Sidebar content here */}
          <ul className="menu w-full grow">
            {/* List item */}
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right btn btn-primary btn-ghost p-0 flex flex-row justify-start align-center is-drawer-close:justify-center is-drawer-close:px-0 px-4 text-base-content/75 hover:text-white"
                data-tip="Play"
              >
                <Gamepad2 className="my-1.5 inline-block size-4" />
                <span className="is-drawer-close:hidden">Play</span>{' '}
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right btn btn-primary btn-ghost p-0 flex flex-row justify-start align-center is-drawer-close:justify-center is-drawer-close:px-0 px-4 text-base-content/75 hover:text-white"
                data-tip="Dictionary"
              >
                <BookOpenText className="my-1.5 inline-block size-4 " />
                <span className="is-drawer-close:hidden">Dictionary</span>{' '}
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right btn btn-primary btn-ghost p-0 flex flex-row justify-start align-center is-drawer-close:justify-center is-drawer-close:px-0 px-4 text-base-content/75 hover:text-white"
                data-tip="Scrabble Solver"
              >
                <Puzzle className="my-1.5 inline-block size-4 " />
                <span className="is-drawer-close:hidden">
                  Scrabble Solver
                </span>{' '}
              </button>
            </li>
          </ul>

            <ul className="menu w-full">
              <li>
                <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right btn btn-primary btn-ghost p-0 flex flex-row justify-start align-center is-drawer-close:justify-center is-drawer-close:px-0 px-4 text-base-content/75 hover:text-white"
                  data-tip="Toggle Theme"
                  onClick={toggleTheme}
                >
                                      <Moon className="my-1.5 inline-block size-4" />

                  {/*theme === 'dark' ? (
                    <Moon className="my-1.5 inline-block size-4" />
                  ) : (
                    <Sun className="my-1.5 inline-block size-4 " />
                  )*/}
                  <span className="is-drawer-close:hidden">Theme</span>{' '}
                </button>
              </li>
              <li>
                <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right btn btn-secondary p-0 flex flex-row justify-start align-center is-drawer-close:justify-center is-drawer-close:px-0 px-4 my-2"
                  data-tip="Toggle Theme"
                  onClick={() => {alert('login modal')}}
                >
             
                    <LogIn className="my-1.5 inline-block size-4 " />
                
                  <span className="is-drawer-close:hidden">Login</span>{' '}
                </button>
              </li>
            </ul>
        </div>
      </div>
    </div>
  )
}
