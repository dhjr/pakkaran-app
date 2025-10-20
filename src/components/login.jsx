"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ErrorComponent from "@/components/errorComponent";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setErr("Please fill in all fields");
      return;
    }

    setErr(null);
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log(data);

      if (!response.ok) {
        setErr(data.message || "Invalid credentials");
        return;
      }

      // ✅ Store the token, user role, and user ID
      localStorage.setItem("token", data.token);
      localStorage.setItem("userRole", data.user.role); // Store role
      localStorage.setItem("userId", data.user.id); // Store user ID

      // ✅ Dispatch custom event to notify Navbar
      window.dispatchEvent(new Event("authChange"));

      alert("Login successful!");

      // ✅ Redirect based on user role
      if (data.user.role === "admin") {
        router.push("/admin"); // Redirect to admin panel for admin users
      } else {
        router.push("/"); // Redirect to homepage for regular users
      }
    } catch (error) {
      console.error("Login error:", error);
      setErr("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {err && <ErrorComponent message={err} />}

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-2 mb-3 border rounded-lg"
        />

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full p-2 mb-3 border rounded-lg"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
