"use client";
import { useState } from "react";
import ErrorComponent from "@/components/errorComponent";

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    contact: "",
    email: "",
    password: "",
  });

  const [err, setErr] = useState(false);
  const [role, setRole] = useState("customer");
  const dataItems = ["name", "age", "contact", "email", "password"];
  const additionalInfoItems = [
    "street",
    "city",
    "state",
    "bio",
    "services offered",
    "description",
    "per hr wage",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const hasEmptyField = Object.values(formData).some((val) => !val);
    if (hasEmptyField) {
      setErr(true);
      return;
    }

    setErr(false);

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        // API returned an error (e.g., 409 or 400)
        setErr(data.message || "Signup failed");
        return;
      }

      console.log("Signup successful:", data);
      // Save token in localStorage or context if needed
      localStorage.setItem("token", data.token);

      alert(`Welcome, ${data.user.username}! Signup successful.`);
    } catch (error) {
      console.error("Error signing up:", error);
      setErr("Something went wrong. Please try again.");
    }
  };

  return (
    <div className=" flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

        {err && <ErrorComponent message="Please fill in all fields" />}

        {dataItems.map((item) => (
          <input
            key={item}
            type={
              item === "age"
                ? "number"
                : item === "password"
                ? "password"
                : "text"
            }
            name={item}
            value={formData[item]}
            onChange={handleChange}
            className="w-full p-2 mb-3 border rounded-lg"
            placeholder={item.charAt(0).toUpperCase() + item.slice(1)}
          />
        ))}

        <button
          type="button"
          className={`m-2 p-2  rounded-xl border-2 border-cyan-900 hover:border-blue-500 hover:bg-blue-500 transition-all duration-200  +
              ${role === "customer" ? `bg-blue-500` : `bg-blue-300/80`}
          } `}
          onClick={() => {
            setRole("customer");
          }}
        >
          Customer
        </button>

        <button
          type="button"
          className={`m-2 p-2  rounded-xl border-2 border-cyan-900 hover:border-blue-500 hover:bg-blue-500 transition-all duration-200  +
              ${role === "service provider" ? `bg-blue-500` : `bg-blue-300/80`}
          } `}
          onClick={() => {
            setRole("service provider");
          }}
        >
          Service provider
        </button>

        {role === "service provider" &&
          additionalInfoItems.map((item) => (
            <input
              key={item}
              type="text"
              name={item}
              value={formData[item] || ""}
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded-lg"
              placeholder={item.charAt(0).toUpperCase() + item.slice(1)}
            />
          ))}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
