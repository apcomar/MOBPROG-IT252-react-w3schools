import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Guestbook from "./pages/Guestbook";
import Resources from "./pages/Resources";
import "./App.css";

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="hextech-app">
        <Navbar />
        <main className="hextech-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;