import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import "./index.css"
import App from "./App"
import Home from "./pages/Home"
import WatchlistPage from "./pages/Watchlist"
import { WatchlistProvider } from "./context/WatchlistContext"

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "watchlist", element: <WatchlistPage /> },
    ],
  },
])

const qc = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

const rootEl = document.getElementById("root")
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <QueryClientProvider client={qc}>
        <WatchlistProvider>
          <RouterProvider router={router} />
        </WatchlistProvider>
      </QueryClientProvider>
    </StrictMode>,
  )
}
