"use client"

import { createContext, useCallback, useContext, useMemo, useReducer } from "react"
import { useLocalStorage } from "../hooks/useLocalStorage"

const WatchlistCtx = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case "INIT":
      return { items: action.payload }
    case "ADD":
      return { items: { ...state.items, [action.payload.id]: action.payload } }
    case "REMOVE": {
      const next = { ...state.items }
      delete next[action.payload]
      return { items: next }
    }
    default:
      return state
  }
}

export function WatchlistProvider({ children }) {
  const [persisted, setPersisted] = useLocalStorage("watchlist.v1", {})
  const [state, dispatch] = useReducer(reducer, { items: {} })

  useMemo(() => dispatch({ type: "INIT", payload: persisted }), [persisted])

  const add = useCallback(
    (m) => {
      dispatch({ type: "ADD", payload: m })
      setPersisted((prev) => ({ ...prev, [m.id]: m }))
    },
    [setPersisted],
  )

  const remove = useCallback(
    (id) => {
      dispatch({ type: "REMOVE", payload: id })
      setPersisted((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    },
    [setPersisted],
  )

  const value = useMemo(
    () => ({
      items: state.items,
      count: Object.keys(state.items).length,
      inWatchlist: (id) => !!state.items[id],
      add,
      remove,
    }),
    [state.items, add, remove],
  )

  return <WatchlistCtx.Provider value={value}>{children}</WatchlistCtx.Provider>
}

export function useWatchlist() {
  const ctx = useContext(WatchlistCtx)
  if (!ctx) throw new Error("useWatchlist must be used within WatchlistProvider")
  return ctx
}
