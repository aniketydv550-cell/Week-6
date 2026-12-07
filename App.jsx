import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="panel"><h1>Page not found</h1><a href="/">Return home</a></div>} />
        </Routes>
      </main>
      <footer className="site-footer">SkyCast · Weather information powered by Open-Meteo</footer>
    </div>
  );
}