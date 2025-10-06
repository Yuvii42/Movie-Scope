"use client"

import { NavLink, useNavigate, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import { useDebounce } from "../hooks/useDebounce"
import { useWatchlist } from "../context/WatchlistContext"
import { motion } from "framer-motion"
import { Search, Bookmark, Film } from "lucide-react"

export default function Navbar() {
  const { count } = useWatchlist()
  const [q, setQ] = useState("")
  const debounced = useDebounce(q, 400)
  const nav = useNavigate()
  const loc = useLocation()

  // Keep query in URL as state for Home page
  useEffect(() => {
    if (loc.pathname !== "/") return
    const url = new URL(window.location.href)
    if (debounced) url.searchParams.set("q", debounced)
    else url.searchParams.delete("q")
    window.history.replaceState(null, "", url.toString())
  }, [debounced, loc.pathname])

  useEffect(() => {
    if (loc.pathname !== "/") setQ("")
  }, [loc.pathname])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-slate-800/70 bg-gradient-to-b from-slate-950/90 via-slate-900/70 to-slate-950/40 backdrop-blur-xl shadow-lg"
    >
      <div className="container mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        {/* --- Brand --- */}
        <button
          onClick={() => nav("/")}
          className="group flex items-center gap-2 text-slate-100 hover:text-white transition-all duration-300"
          aria-label="CineScope Home"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 text-white shadow-md group-hover:shadow-lg transition-all duration-300">
            <Film className="w-5 h-5" />
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 bg-white transition-all duration-300" />
          </div>
          <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 text-transparent bg-clip-text">
            MovieScope
          </span>
        </button>

        {/* --- Search --- */}
        <div className="mx-auto w-full max-w-xl relative">
          <label className="sr-only" htmlFor="search">
            Search movies
          </label>
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
          <input
            id="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search movies by title..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/60 text-slate-100 placeholder-slate-400 border border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 backdrop-blur-md"
          />
        </div>

        {/* --- Watchlist --- */}
        <NavLink
          to="/watchlist"
          className="relative flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-slate-100 bg-slate-800/60 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 border border-slate-700/60 hover:border-transparent shadow-md hover:shadow-purple-500/20 transition-all duration-300"
          aria-label="Go to watchlist"
        >
          <Bookmark className="w-4.5 h-4.5" />
          <span className="hidden sm:inline-block">Watchlist</span>
          {count > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 flex items-center justify-center h-5 w-5 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 text-black text-[11px] font-bold shadow-lg border border-emerald-300/40"
              aria-label={`Watchlist count: ${count}`}
            >
              {count}
            </span>
          )}
        </NavLink>
      </div>
    </motion.header>
  )
}
