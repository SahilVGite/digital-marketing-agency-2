import { createContext, useContext } from 'react'

export const AppContext = createContext({ ready: true, go: () => {} })

/** ready: false while the preloader is on screen. go(to): animated navigation. */
export const useApp = () => useContext(AppContext)
