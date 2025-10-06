"use client"

import { useEffect, useRef, useState } from "react"

export function useLocalStorage(key, initialValue) {
  const isHydrated = useRef(false)
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") return initialValue
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    if (!isHydrated.current) {
      isHydrated.current = true
      return
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }, [key, value])

  return [value, setValue]
}
