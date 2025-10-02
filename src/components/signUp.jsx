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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // check for missing fields
    const hasEmptyField = Object.values(formData).some((val) => !val);
    if (hasEmptyField) {
      setErr(true);
      return;
    }

    setErr(false);
    console.log("Form submitted:", formData);
    // Later: send data to backend API
  };

  return (
    <div className="flex justify-center items-center bg-gray-100">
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
          className={`m-2 p-2  rounded-xl border-2 border-cyan-900 hover:border-blue-500 hover:bg-blue-500 transition-all duration-200  +
              ${role === "service provider" ? `bg-blue-500` : `bg-blue-300/80`}
          } `}
          onClick={() => {
            setRole("service provider");
          }}
        >
          Service provider
        </button>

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
