import { Outlet } from "react-router-dom"
import Navbar from "./components/Navbar"

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="container mx-auto w-full max-w-7xl flex-1 px-4 pb-10 pt-6">
        <Outlet />
      </main>
      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-400">
        Built with Love ❤️ by Yuvraj Singh, Connect: yuvrajsingh.dev4@gmail.com
      </footer>
    </div>
  )
}
