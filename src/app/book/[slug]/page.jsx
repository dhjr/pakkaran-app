"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import { notFound } from "next/navigation";
import { isValidServiceSlug } from "@/utils/validServiceSlug";

export default function BookingPage() {
	const { slug } = useParams();
	// Example
	if (!isValidServiceSlug(slug)) {
		notFound();
	}

	// Convert slug to readable name
	const serviceName = slug
		.replace(/-/g, " ")
		.replace(/\b\w/g, (l) => l.toUpperCase());

	// Form state
	const [form, setForm] = useState({
		name: "",
		address: "",
		date: "",
		time: "",
	});

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log("Booking submitted:", { ...form, service: slug });
		// Here, connect to Supabase or backend
		alert("Booking submitted!");
	};

	return (
		<div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-xl mt-8">
			<h1 className="text-2xl font-bold text-gray-800 mb-4">
				Book: {serviceName}
			</h1>

			<form onSubmit={handleSubmit} className="space-y-4">
				<input
					type="text"
					name="name"
					placeholder="Your full name"
					value={form.name}
					onChange={handleChange}
					required
					className="w-full border border-gray-300 rounded-lg px-4 py-2"
				/>

				<input
					type="text"
					name="address"
					placeholder="Your address"
					value={form.address}
					onChange={handleChange}
					required
					className="w-full border border-gray-300 rounded-lg px-4 py-2"
				/>

				<input
					type="date"
					name="date"
					value={form.date}
					onChange={handleChange}
					required
					className="w-full border border-gray-300 rounded-lg px-4 py-2"
				/>

				<input
					type="time"
					name="time"
					value={form.time}
					onChange={handleChange}
					required
					className="w-full border border-gray-300 rounded-lg px-4 py-2"
				/>

				<button
					type="submit"
					className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700"
				>
					Submit Booking
				</button>
			</form>
		</div>
	);
}
