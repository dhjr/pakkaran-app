// /app/admin/page.jsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminUsers from "@/components/admin/AdminUsers";
import AdminProviders from "@/components/admin/AdminProviders";
import AdminServices from "@/components/admin/AdminServices";

export default function AdminPanel() {
  const { user, isAdmin, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [clientSideCheck, setClientSideCheck] = useState(false);

  // Client-side only check
  useEffect(() => {
    setClientSideCheck(true);

    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("userRole");

    console.log("Admin page check:", {
      token,
      userRole,
      user,
      isAdmin,
      loading,
    });

    if (!loading && !token) {
      console.log("No token found, redirecting to login");
      router.push("/login");
      return;
    }

    if (!loading && token && userRole !== "admin") {
      console.log("User is not admin, redirecting to home");
      router.push("/");
      return;
    }
  }, [user, isAdmin, loading, router]);

  // Show loading state
  if (!clientSideCheck || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading admin panel...</div>
      </div>
    );
  }

  // Check if user is authenticated and is admin
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("userRole");

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Redirecting to login...</div>
      </div>
    );
  }

  if (userRole !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Access denied. Redirecting...</div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboard />;
      case "users":
        return <AdminUsers />;
      case "providers":
        return <AdminProviders />;
      case "services":
        return <AdminServices />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <div className="text-sm text-gray-500">Welcome, Admin</div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: "dashboard", name: "Dashboard" },
                { id: "users", name: "Users" },
                { id: "providers", name: "Providers" },
                { id: "services", name: "Services" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">{renderContent()}</div>
      </div>
    </div>
  );
}
