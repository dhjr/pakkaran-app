// /components/admin/AdminDashboard.jsx
"use client";

import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("No authentication token found");
        setLoading(false);
        return;
      }

      console.log(
        "Fetching dashboard with token:",
        token.substring(0, 20) + "..."
      );

      const response = await fetch("http://localhost:5000/admin/dashboard", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      console.log("Dashboard response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log("Dashboard data received:", data);
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
      setError(error.message || "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="text-lg">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 text-lg mb-4">Error: {error}</div>
        <button
          onClick={fetchStats}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-8 text-red-600">
        No data received from server
      </div>
    );
  }

  const statCards = [
    { label: "Total Users", value: stats.total_users, color: "blue" },
    { label: "Total Providers", value: stats.total_providers, color: "green" },
    { label: "Total Customers", value: stats.total_customers, color: "purple" },
    { label: "Total Services", value: stats.total_services, color: "orange" },
    { label: "Total Reviews", value: stats.total_reviews, color: "pink" },
  ];

  const colorClasses = {
    blue: "text-blue-600",
    green: "text-green-600",
    purple: "text-purple-600",
    orange: "text-orange-600",
    pink: "text-pink-600",
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Platform Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="bg-white p-6 rounded-lg shadow-sm border"
          >
            <div
              className={`text-2xl font-bold ${colorClasses[stat.color]} mb-2`}
            >
              {stat.value}
            </div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
