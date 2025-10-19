"use client";
import React, { useState } from "react";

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

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.avatar}>{initials(profile.name)}</div>
          <div style={{ flex: 1 }}>
            <h1 style={styles.name}>{profile.name}</h1>
            <div style={styles.meta}>
              <span style={styles.role}>{profile.role}</span>
              <span style={styles.dot}>•</span>
              <span style={styles.rating}>⭐ {profile.rating}</span>
            </div>
          </div>
          <div>
            <button
              style={styles.button}
              onClick={() => {
                setEditing(true);
                setForm(profile);
              }}
            >
              Edit
            </button>
          </div>
        </div>

        {!editing ? (
          <div style={styles.body}>
            <div style={styles.row}>
              <div style={styles.label}>Age</div>
              <div style={styles.value}>{profile.age}</div>
            </div>
            <div style={styles.row}>
              <div style={styles.label}>Email</div>
              <div style={styles.value}>{profile.email}</div>
            </div>
            <div style={styles.row}>
              <div style={styles.label}>Phone</div>
              <div style={styles.value}>{profile.phone}</div>
            </div>
            <div style={styles.row}>
              <div style={styles.label}>Location</div>
              <div style={styles.value}>{profile.location}</div>
            </div>
            <div style={styles.row}>
              <div style={styles.label}>Bio</div>
              <div style={styles.value}>{profile.bio}</div>
            </div>
            <div style={styles.row}>
              <div style={styles.label}>Services</div>
              <div style={styles.value}>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {profile.services.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div style={{ marginTop: 12, color: "#666", fontSize: 13 }}>
              Note: This page uses local boilerplate data. Backend integration
              will be added later.
            </div>
          </div>
        ) : (
          <div style={styles.body}>
            <div style={styles.formRow}>
              <label style={styles.formLabel}>Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.formRow}>
              <label style={styles.formLabel}>Age</label>
              <input
                name="age"
                type="number"
                value={form.age}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.formRow}>
              <label style={styles.formLabel}>Email</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.formRow}>
              <label style={styles.formLabel}>Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.formRow}>
              <label style={styles.formLabel}>Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.formRow}>
              <label style={styles.formLabel}>Bio</label>
              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                style={{ ...styles.input, height: 80 }}
              />
            </div>

            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              <button
                style={{
                  ...styles.button,
                  background: "#0b5fff",
                  color: "#fff",
                }}
                onClick={saveProfile}
              >
                Save
              </button>
              <button
                style={{ ...styles.button, background: "#eee" }}
                onClick={cancelEdit}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: 24,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    background: "#f5f7fb",
  },
  card: {
    width: 800,
    maxWidth: "95%",
    background: "#fff",
    borderRadius: 10,
    boxShadow: "0 6px 18px rgba(12,24,40,0.08)",
    padding: 20,
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    marginBottom: 12,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "#dde8ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    fontWeight: 700,
    color: "#0b5fff",
  },
  name: {
    margin: 0,
    fontSize: 20,
  },
  meta: {
    display: "flex",
    gap: 8,
    alignItems: "center",
    color: "#666",
    fontSize: 13,
    marginTop: 6,
  },
  role: {
    background: "#f1f7ff",
    padding: "4px 8px",
    borderRadius: 6,
    color: "#0b5fff",
  },
  dot: {
    opacity: 0.6,
  },
  rating: {
    display: "inline-flex",
    alignItems: "center",
  },
  button: {
    padding: "8px 12px",
    borderRadius: 8,
    border: "1px solid #ddd",
    background: "#fff",
    cursor: "pointer",
  },
  body: {
    marginTop: 8,
    display: "grid",
    gap: 12,
  },
  row: {
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
  },
  label: {
    width: 120,
    color: "#333",
    fontWeight: 600,
  },
  value: {
    flex: 1,
    color: "#333",
  },
  formRow: {
    display: "flex",
    gap: 12,
    alignItems: "center",
  },
  formLabel: {
    width: 120,
    fontWeight: 600,
  },
  input: {
    flex: 1,
    padding: "8px 10px",
    borderRadius: 6,
    border: "1px solid #ddd",
    fontSize: 14,
  },
};
