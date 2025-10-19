"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const initialProfile = {
  id: "user_001",
  name: "Aarav Sharma",
  age: 29,
  email: "aarav.sharma@example.com",
  phone: "+91 98765 43210",
  role: "Service Provider",
  bio: "Experienced electrician focusing on residential wiring, safety inspections and appliance repairs.",
  location: "Bengaluru, India",
  rating: 4.7,
  services: [
    "Residential wiring",
    "Appliance repair",
    "LED lighting installation",
  ],
};

export default function ProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const router = useRouter();

  function initials(name) {
    return (name || "")
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: name === "age" ? Number(value) : value }));
  }

  function saveProfile() {
    // TODO: send `form` to backend when available
    setProfile(form);
    setEditing(false);
    console.log("Profile saved (local):", form);
  }

  function cancelEdit() {
    setForm(profile);
    setEditing(false);
  }

  function handleLogout() {
    // Remove token from localStorage
    localStorage.removeItem("token");

    // Dispatch authChange event to update navbar
    window.dispatchEvent(new Event("authChange"));

    // Redirect to home page
    router.push("/");

    // Optional: Show confirmation message
    alert("You have been logged out successfully.");
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8 flex justify-center items-start">
      <div className="max-w-4xl w-full bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6">
          {/* Header Section */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-18 h-18 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl font-bold">
              {initials(profile.name)}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold text-gray-900">
                {profile.name}
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-sm font-medium">
                  {profile.role}
                </span>
                <span className="text-gray-400">•</span>
                <span className="flex items-center gap-1 text-sm text-gray-600">
                  ⭐ {profile.rating}
                </span>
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
                <div className="w-32 font-semibold text-gray-700">Age</div>
                <div className="flex-1 text-gray-900">{profile.age}</div>
              </div>
              <div className="flex gap-4">
                <div className="w-32 font-semibold text-gray-700">Email</div>
                <div className="flex-1 text-gray-900">{profile.email}</div>
              </div>
              <div className="flex gap-4">
                <div className="w-32 font-semibold text-gray-700">Phone</div>
                <div className="flex-1 text-gray-900">{profile.phone}</div>
              </div>
              <div className="flex gap-4">
                <div className="w-32 font-semibold text-gray-700">Location</div>
                <div className="flex-1 text-gray-900">{profile.location}</div>
              </div>
              <div className="flex gap-4">
                <div className="w-32 font-semibold text-gray-700">Bio</div>
                <div className="flex-1 text-gray-900">{profile.bio}</div>
              </div>
              <div className="flex gap-4">
                <div className="w-32 font-semibold text-gray-700">Services</div>
                <div className="flex-1 text-gray-900">
                  <ul className="list-disc list-inside space-y-1">
                    {profile.services.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-500 italic">
                Note: This page uses local boilerplate data. Backend integration
                will be added later.
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">Age</label>
                <input
                  name="age"
                  type="number"
                  value={form.age}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">
                  Email
                </label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">
                  Phone
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4 items-center">
                <label className="w-32 font-semibold text-gray-700">
                  Location
                </label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
              <div className="flex gap-4">
                <label className="w-32 font-semibold text-gray-700 pt-2">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  rows={4}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-vertical"
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={saveProfile}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                >
                  Save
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
