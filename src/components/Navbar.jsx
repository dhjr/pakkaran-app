// /components/Navbar.jsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    // Check auth status and role on component mount
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("userRole");
      setIsLoggedIn(!!token);
      setUserRole(role);
    };

    // Check initially
    checkAuth();

    // Listen for auth changes
    window.addEventListener("authChange", checkAuth);

    // Also listen for storage changes
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("authChange", checkAuth);
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  const isAdmin = isLoggedIn && userRole === "admin";

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="text-xl font-bold text-green-700">
        Kerala Home Services
      </div>
      <ul className="flex space-x-6 text-gray-700 font-medium">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/services">Services</Link>
        </li>
        {isAdmin && (
          <li>
            <Link href="/admin" className="text-blue-600 font-semibold">
              Admin Panel
            </Link>
          </li>
        )}
        <li>
          {isLoggedIn ? (
            <Link href="/profile">Profile</Link>
          ) : (
            <Link href="/login">Login</Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
