"use client"

import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { fetchPopular, searchMovies } from "../lib/tmdb"
import SkeletonCard from "../components/SkeletonCard"
import MovieCard from "../components/MovieCard"
import EmptyState from "../components/EmptyState"

export default function Home() {
  const [search, setSearch] = useState(() => {
    const url = new URL(window.location.href)
    return url.searchParams.get("q") ?? ""
  })

  useEffect(() => {
    const handler = () => {
      const url = new URL(window.location.href)
      setSearch(url.searchParams.get("q") ?? "")
    }
    window.addEventListener("popstate", handler)
    return () => window.removeEventListener("popstate", handler)
  }, [])

  const isSearching = search.trim().length > 0
  const queryKey = useMemo(() => (isSearching ? ["search", search] : ["popular"]), [isSearching, search])

  const queryFn = async ({ signal }) => {
    if (isSearching) {
      const results = await searchMovies(search, signal)
      return results
    } else {
      const results = await fetchPopular(signal)
      return results
    }
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey,
    queryFn,
    keepPreviousData: true,
  })

  if (isError) {
    return (
      <EmptyState title="Something went wrong" description={(error && error.message) || "Please try again later."} />
    )
  }

  return (
    <section className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-pretty text-2xl font-bold">{isSearching ? "Search Results" : "Popular Movies"}</h1>
        <p className="text-sm text-slate-400">{isSearching ? "Showing matches" : "Fetched from TMDB"}</p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {data.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      ) : (
        <EmptyState title="No movies found" description="Try a different search term." />
      )}
    </section>
  )
}
