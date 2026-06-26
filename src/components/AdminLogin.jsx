import { useState } from 'react';

export default function AdminLogin({ onLoginSuccess }) {
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === "admin") {
      onLoginSuccess();
    } else {
      alert("Incorrect password!");
    }
  };

  return (
    <div className="p-10 text-center">
      <h2 className="text-xl mb-4">Admin Login</h2>
      <input 
        type="password" 
        placeholder="Enter Admin Password" 
        className="border p-2 rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)} 
      />
      <button 
        onClick={handleLogin}
        className="ml-2 bg-blue-600 text-white p-2 rounded"
      >
        Login
      </button>
    </div>
  );
}