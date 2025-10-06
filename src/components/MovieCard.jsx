"use client"

import { posterUrl } from "../lib/tmdb"
import { useWatchlist } from "../context/WatchlistContext"
import { motion } from "framer-motion"
import { BookmarkPlus, BookmarkCheck, Star } from "lucide-react"

export default function MovieCard({ movie }) {
  const { add, remove, inWatchlist } = useWatchlist()
  const isSaved = inWatchlist(movie.id)

  const poster = posterUrl(movie.poster_path, "w342")
  const title = movie.title
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "—"
  const rating = movie.vote_average ? Math.round(movie.vote_average * 10) / 10 : "—"

  return (
    <motion.article
      whileHover={{ scale: 1.04 }}
      transition={{ type: "spring", stiffness: 220, damping: 15 }}
      className="relative group overflow-hidden rounded-2xl bg-slate-900/60 shadow-xl border border-slate-800/60 backdrop-blur-md hover:shadow-2xl hover:border-slate-700/80 transition-all duration-300"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden rounded-t-2xl">
        {poster ? (
          <img
            src={poster}
            alt={`${title} poster`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            crossOrigin="anonymous"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-800 text-slate-400 text-sm font-medium">
            No Image
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-all duration-300" />

        {/* Movie info (bottom overlay) */}
        <div className="absolute bottom-0 w-full p-3 text-white z-10">
          <h3 className="text-base font-semibold leading-tight line-clamp-2 drop-shadow-lg">
            {title}
          </h3>
          <div className="mt-1 flex items-center justify-between text-xs text-slate-300">
            <span className="bg-slate-800/60 px-2 py-0.5 rounded-md backdrop-blur-sm border border-slate-700/40">
              {year}
            </span>
            <span className="flex items-center gap-1 bg-yellow-500/20 px-2 py-0.5 rounded-md border border-yellow-400/30 text-yellow-300">
              <Star className="w-3.5 h-3.5 fill-yellow-300" /> {rating}
            </span>
          </div>
        </div>

        {/* Floating Add/Remove button */}
        <div className="absolute top-3 right-3 z-20">
          {!isSaved ? (
            <button
              onClick={() => add(movie)}
              aria-label={`Add ${title} to watchlist`}
              className="p-2 rounded-full bg-slate-900/70 backdrop-blur-sm border border-slate-700/50 text-slate-100 hover:bg-purple-600 hover:text-white shadow-lg transition-all duration-300 hover:scale-110"
            >
              <BookmarkPlus className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => remove(movie.id)}
              aria-label={`Remove ${title} from watchlist`}
              className="p-2 rounded-full bg-purple-600 text-white hover:bg-purple-700 shadow-lg transition-all duration-300 hover:scale-110"
            >
              <BookmarkCheck className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Footer Button (for accessibility & fallback) */}
      <div className="p-3 bg-slate-950/40 backdrop-blur-sm border-t border-slate-800 flex items-center justify-center">
        {!isSaved ? (
          <button
            onClick={() => add(movie)}
            className="w-full py-2.5 font-semibold text-sm rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white shadow-md hover:shadow-xl transition-all duration-300"
            aria-label={`Add ${title} to watchlist`}
          >
            Add to Watchlist
          </button>
        ) : (
          <button
            onClick={() => remove(movie.id)}
            className="w-full py-2.5 font-semibold text-sm rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all duration-300"
            aria-label={`Remove ${title} from watchlist`}
          >
            Remove
          </button>
        )}
      </div>
    </motion.article>
  )
}
