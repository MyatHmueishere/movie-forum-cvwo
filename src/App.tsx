import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import MovieDetails from "./pages/MovieDetails";
import YourPosts from "./pages/YourPosts";
import Header from "./components/Header";
import "./App.css";

function App() {
  const [user, setUser] = useState<{ id: number; name: string } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (userData: { id: number; name: string }) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <Router>
      {user && <Header username={user.name} onLogout={handleLogout} isLoggedIn={!!user} />}
      <Routes>
        <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} />
        <Route path="/" element={user ? <Home username={user.name} /> : <Navigate to="/login" />} />
        <Route path="/movie/:id" element={user ? <MovieDetails user={user} /> : <Navigate to="/login" />} />
        <Route path="/myposts" element={user ? <YourPosts user={user} /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;