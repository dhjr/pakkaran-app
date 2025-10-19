"use client";
import { useState } from "react";
import { useRouter } from "next/navigation"; // Added useRouter
import ErrorComponent from "@/components/errorComponent";

export default function SignUp() {
  const [role, setRole] = useState("customer");
  const [err, setErr] = useState("");
  const router = useRouter(); // Added router for navigation

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    age: "",
    // provider-specific fields:
    street: "",
    city: "",
    state: "",
    bio: "",
    service_name: "",
    service_description: "",
    hourly_wage: "",
  });

  const baseFields = ["name", "age", "contact", "email", "password"];
  const providerFields = [
    "street",
    "city",
    "state",
    "bio",
    "service_name",
    "service_description",
    "hourly_wage",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    // Basic validation
    const requiredFields =
      role === "service provider"
        ? [...baseFields, ...providerFields]
        : baseFields;
    const hasEmpty = requiredFields.some((key) => !formData[key]);

    if (hasEmpty) {
      setErr("Please fill in all required fields");
      return;
    }

    try {
      // 🔹 Prepare request body according to backend schema
      const bodyData = {
        username: formData.name,
        email: formData.email,
        password: formData.password,
        first_name: formData.name,
        last_name: null,
        role: role === "service provider" ? "provider" : "customer",
        phone_number: formData.contact,
        city: role === "service provider" ? formData.city : null,
        street: role === "service provider" ? formData.street : null,
        state: role === "service provider" ? formData.state : null,
        bio: role === "service provider" ? formData.bio : null,
        service_name:
          role === "service provider" ? formData.service_name : null,
        service_description:
          role === "service provider" ? formData.service_description : null,
        hourly_wage:
          role === "service provider" ? Number(formData.hourly_wage) : null,
      };

      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErr(data.message || "Signup failed.");
        return;
      }

      localStorage.setItem("token", data.token);

      // ✅ Dispatch custom event to notify Navbar (same as login)
      window.dispatchEvent(new Event("authChange"));

      alert(`Welcome, ${data.user.username}! Signup successful.`);
      console.log("Signup successful:", data);

      // ✅ Redirect to home page after successful signup
      router.push("/");
    } catch (error) {
      console.error("Signup error:", error);
      setErr("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

        {err && <ErrorComponent message={err} />}

        {/* Base fields */}
        {baseFields.map((field) => (
          <input
            key={field}
            type={
              field === "age"
                ? "number"
                : field === "password"
                ? "password"
                : field === "email"
                ? "email"
                : "text"
            }
            name={field}
            value={formData[field]}
            onChange={handleChange}
            className="w-full p-2 mb-3 border rounded-lg"
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          />
        ))}

        {/* Role selector */}
        <div className="flex justify-center mb-4">
          {["customer", "service provider"].map((r) => (
            <button
              key={r}
              type="button"
              className={`mx-1 px-3 py-2 rounded-xl border-2 ${
                role === r
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-gray-400 bg-gray-100"
              } transition-all duration-200`}
              onClick={() => setRole(r)}
            >
              {r === "customer" ? "Customer" : "Service Provider"}
            </button>
          ))}
        </div>

        {/* Provider-specific fields */}
        {role === "service provider" &&
          providerFields.map((field) => (
            <input
              key={field}
              type={field === "hourly_wage" ? "number" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className="w-full p-2 mb-3 border rounded-lg"
              placeholder={field
                .replace(/_/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase())}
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
