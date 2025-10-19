"use client";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-extrabold text-green-700 mb-4">404</h1>
      <p className="text-lg text-gray-600 mb-6">
        Oops! The page you're looking for doesn't exist.
      </p>
      <a
        href="/"
        className="bg-green-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-green-700"
      >
        Go Back Home
      </a>
    </div>
  );
}
