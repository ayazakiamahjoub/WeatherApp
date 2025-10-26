import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import About from "./pages/About";
import Auth from './pages/Auth'
import SearchBar from "./components/SearchBar";

function App() {
  return (
    <Router>
      <div className="app">
        <Header/>
      <Navbar />
      <SearchBar />
      <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Weather" element={<Weather />} />
        <Route path="/About" element={<About />} />
         <Route path="/Auth" element={<Auth />} />
      </Routes>
      </main>
      </div>
    </Router>
  );
}

export default App;

