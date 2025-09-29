"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async(e) => {
    e.preventDefault();

    // Simple validation
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    // For now, just log the values
    console.log("Email:", email);
    console.log("Password:", password);

    try {
      // 1. Send the data to the backend API
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ // Send email and password as JSON
          email: email,
          password: password, // The server will hash this
        }),
      });

      // 2. Handle the response status
      if (response.ok) {
        // HTTP 201 (Created)
        const data = await response.json();
        alert('Registration successful!');
        
        // Clear the form fields on success
        setEmail('');
        setPassword('');
      } else {
        // Handle client-side errors (400, 409, etc.)
        const errorData = await response.json();
        alert(`Registration failed: ${errorData.message}`);
      }

    } catch (error) {
      // Handle network errors (e.g., server is down)
      console.error('Network Error:', error);
      alert('A network error occurred. Please check if the server is running on port 5000.');
    }

    // Later: send data to backend API
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-3 border rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-3 border rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600"
        >
          Login
        </button>
      </form>
    </div>
  );
}