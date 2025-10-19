// src/hooks/useAuthCheck.js
"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export function useAuthCheck(redirectPath = "/login") {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        // No token found, redirect to login
        const currentPath = window.location.pathname + window.location.search;
        router.push(
          `${redirectPath}?redirect=${encodeURIComponent(currentPath)}`
        );
        return;
      }

      try {
        // Verify token with backend
        const response = await fetch("http://localhost:5000/api/profiles/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          setIsAuthenticated(true);
        } else {
          // Token is invalid or expired
          localStorage.removeItem("token");
          window.dispatchEvent(new Event("authChange"));
          const currentPath = window.location.pathname + window.location.search;
          router.push(
            `${redirectPath}?redirect=${encodeURIComponent(currentPath)}`
          );
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        // Network error or server down
        const currentPath = window.location.pathname + window.location.search;
        router.push(
          `${redirectPath}?redirect=${encodeURIComponent(currentPath)}`
        );
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router, redirectPath, pathname]);

  return { isAuthenticated, loading };
}
