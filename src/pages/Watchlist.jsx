"use client"

import { useWatchlist } from "../context/WatchlistContext"
import MovieCard from "../components/MovieCard"
import EmptyState from "../components/EmptyState"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

export default function WatchlistPage() {
  const { items, count } = useWatchlist()
  const nav = useNavigate()
  const movies = Object.values(items)

  if (count === 0) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20"
        >
          <EmptyState
            title="Your Watchlist is Empty 🎬"
            description="Save movies you want to watch later — they’ll appear here!"
            action={
              <button
                className="mt-4 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium shadow-md hover:shadow-lg hover:scale-[1.03] transition-all"
                onClick={() => nav("/")}
                aria-label="Browse Movies"
              >
                Browse Movies
              </button>
            }
          />
        </motion.div>
      </div>
    )
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 sm:p-10 text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto space-y-10"
      >
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 tracking-tight">
            🎞️ Your Watchlist
          </h1>
          <p className="text-sm sm:text-base text-slate-400 font-medium">
            {count} {count === 1 ? "movie" : "movies"} saved
          </p>
        </div>

        {/* Movie Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {movies.map((m, index) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="hover:scale-[1.03] transition-all duration-300"
            >
              <MovieCard movie={m} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
