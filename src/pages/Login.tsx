import { useState } from "react";

interface LoginProps {
  onLogin: (user: { id: number; name: string }) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    if (!username.trim()) return;
    fetch("http://localhost:8080/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: username }),
    })
      .then(res => res.json())
      .then(data => {
        onLogin({ id: data.ID, name: data.name }); 
      });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">MOVIE<span>HUB</span></h1>
        <p className="login-subtitle">Streamline your discussions.</p>
        
        <div className="login-form">
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
          <button onClick={handleLogin}>Login</button>
        </div>
      </div>
    </div>
  );
}