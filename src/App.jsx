import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import Stats from "./pages/Stats"

export default function App() {
  return (
    <div>
      <nav style={{ padding: "1rem", background: "#eee" }}>
        <Link to="/">Home</Link> | <Link to="/stats">Stats</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </div>
  )
}