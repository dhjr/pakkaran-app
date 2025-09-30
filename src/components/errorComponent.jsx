"use client";

export default function ErrorComponent({ message = "An error occurred." }) {
  return (
    <div className="error w-50 bg-red-50 rounded-md p-4 mb-4 text-red-800 border border-red-200">
      <p>{message}</p>
    </div>
  );
}
