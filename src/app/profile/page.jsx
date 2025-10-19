"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveLoading, setSaveLoading] = useState(false);
  const router = useRouter();

  // Fetch profile data from backend
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
        return;
      }

      const response = await fetch("http://localhost:5000/api/profiles/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          // Token is invalid, redirect to login
          localStorage.removeItem("token");
          window.dispatchEvent(new Event("authChange"));
          router.push("/login");
          return;
        }
        throw new Error("Failed to fetch profile");
      }

      const profileData = await response.json();
      setProfile(profileData);
      setForm(profileData); // Initialize form with fetched data
    } catch (err) {
      setError(err.message);
      console.error("Profile fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [router]);

  function initials(name) {
    if (!name) return "US";
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  async function saveProfile() {
    try {
      setSaveLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      // Prepare the update data according to your backend schema
      const updateData = {
        first_name: form.first_name || null,
        last_name: form.last_name || null,
        phone_number: form.phone_number || null,
        street: form.street || null,
        city: form.city || null,
        state: form.state || null,
      };

      // Only include bio if user is a provider
      const isProvider = profile.role === "provider" || profile.role === "both";
      if (isProvider) {
        updateData.bio = form.bio || null;
      }

      const response = await fetch("http://localhost:5000/api/profiles/me", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update profile");
      }

      const result = await response.json();
      console.log("Update result:", result);

      // Refetch the complete profile to get updated data including provider details
      await fetchProfile();

      setEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
      console.error("Profile update error:", err);
    } finally {
      setSaveLoading(false);
    }
  }

  function cancelEdit() {
    setForm(profile);
    setEditing(false);
    setError("");
  }

  function handleLogout() {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("authChange"));
    router.push("/");
    alert("You have been logged out successfully.");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">Error: {error}</div>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
        <div className="text-center">
          <p className="text-gray-600">No profile data found.</p>
        </div>
      </div>
    );
  }

  const fullName = `${profile.first_name || ""} ${
    profile.last_name || ""
  }`.trim();
  const isProvider = profile.role === "provider" || profile.role === "both";
  const services = profile.services_offered || [];

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8 flex justify-center items-start">
      <div className="max-w-4xl w-full bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6">
          {/* Error Display */}
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {/* Header Section */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-18 h-18 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl font-bold">
              {initials(fullName)}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold text-gray-900">
                {fullName}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-sm font-medium capitalize">
                  {profile.role}
                </span>
                {isProvider && profile.rating && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span className="flex items-center gap-1 text-sm text-gray-600">
                      ⭐ {profile.rating}
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              {!editing && (
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 border border-red-300 rounded-lg bg-white text-red-600 hover:bg-red-50 transition-colors duration-200 font-medium"
                >
                  Logout
                </button>
              )}
              <button
                onClick={() => {
                  setEditing(true);
                  setForm(profile);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                {editing ? "Editing..." : "Edit"}
              </button>
            </div>
          </div>

          {/* Body Section */}
          {!editing ? (
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-32 font-semibold text-gray-700">Email</div>
                <div className="flex-1 text-gray-900">{profile.email}</div>
              </div>
              <div className="flex gap-4">
                <div className="w-32 font-semibold text-gray-700">Phone</div>
                <div className="flex-1 text-gray-900">
                  {profile.phone_number || "Not provided"}
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-32 font-semibold text-gray-700">Location</div>
                <div className="flex-1 text-gray-900">
                  {[profile.street, profile.city, profile.state]
                    .filter(Boolean)
                    .join(", ") || "Not provided"}
                </div>
              </div>

              {/* Provider-specific fields */}
              {isProvider && (
                <>
                  <div className="flex gap-4">
                    <div className="w-32 font-semibold text-gray-700">Bio</div>
                    <div className="flex-1 text-gray-900">
                      {profile.bio || "No bio provided"}
                    </div>
                  </div>
                  {services.length > 0 && (
                    <div className="flex gap-4">
                      <div className="w-32 font-semibold text-gray-700">
                        Services
                      </div>
                      <div className="flex-1 text-gray-900">
                        <div className="space-y-2">
                          {services.map((service, i) => (
                            <div
                              key={i}
                              className="border-l-4 border-blue-500 pl-3"
                            >
                              <div className="font-medium">
                                {service.service_name}
                              </div>
                              {service.service_description && (
                                <div className="text-sm text-gray-600">
                                  {service.service_description}
                                </div>
                              )}
                              {service.hourly_wage && (
                                <div className="text-sm text-green-600 font-semibold">
                                  ₹{service.hourly_wage}/hour
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">
                  First Name
                </label>
                <input
                  name="first_name"
                  value={form.first_name || ""}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">
                  Last Name
                </label>
                <input
                  name="last_name"
                  value={form.last_name || ""}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">
                  Phone
                </label>
                <input
                  name="phone_number"
                  value={form.phone_number || ""}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">
                  Street
                </label>
                <input
                  name="street"
                  value={form.street || ""}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">City</label>
                <input
                  name="city"
                  value={form.city || ""}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">
                  State
                </label>
                <input
                  name="state"
                  value={form.state || ""}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>

              {/* Provider-specific editable fields */}
              {isProvider && (
                <div className="flex gap-4">
                  <label className="w-32 font-semibold text-gray-700 pt-2">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={form.bio || ""}
                    onChange={handleChange}
                    rows={4}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-vertical"
                    placeholder="Tell customers about your experience and expertise..."
                  />
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button
                  onClick={saveProfile}
                  disabled={saveLoading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-medium"
                >
                  {saveLoading ? "Saving..." : "Save"}
                </button>
                <button
                  onClick={cancelEdit}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors duration-200 font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
