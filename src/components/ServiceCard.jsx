// components/ServiceCard.jsx
import Link from "next/link";

export default function ServiceCard({ title, description, imageUrl, slug }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full">
      <div className="h-48 bg-gray-200 relative">
        {/* Image placeholder */}
        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
          <span className="text-white text-lg font-semibold">{title}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 leading-relaxed mb-4">{description}</p>

        <div className="flex justify-end">
          <Link
            href={`/book/${slug}`}
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
          >
            View Providers →
          </Link>
        </div>
      </div>
    </div>
  );
}
