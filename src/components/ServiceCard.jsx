import Link from "next/link";

export default function ServiceCard({ title, description, imageUrl, slug }) {
	return (
		<div className="bg-white max-w-96 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300">
			<img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
			<div className="p-4">
				<h2 className="text-xl font-semibold text-green-700">{title}</h2>
				<p className="text-gray-600 text-sm mt-1">{description}</p>
				<Link href={`/book/${slug}`}>
					<button className="mt-4 w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700">
						Book Now
					</button>
				</Link>
			</div>
		</div>
	);
}
