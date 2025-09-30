"use client";
import { useState } from "react";
import ErrorComponent from "@/components/errorComponent";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState({});
  const dataItems = ["name", "age", "contact", "email", "password"];

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!email || !password || !data.name || !data.age || !data.contact) {
      <ErrorComponent message="Please fill in all fields" />;
      return;
    }

    // For now, just log the values
    console.log("Email:", email);
    console.log("Password:", password);
  };

  // Later: send data to backend API

  return (
    <div className="flex justify-center items-center  bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

        {dataItems.map((item) => (
          <input
            key={item}
            type="text"
            name={item}
            id={item}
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
