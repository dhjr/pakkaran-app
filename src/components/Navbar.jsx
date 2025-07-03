// /components/Navbar.jsx
import Link from "next/link";

export default function Navbar() {
	return (
		<nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
			<div className="text-xl font-bold text-green-700">
				Kerala Home Services
			</div>
			<ul className="flex space-x-6 text-gray-700 font-medium">
				<li>
					<Link href="/">Home</Link>
				</li>
				<li>
					<Link href="/Services">Services</Link>
				</li>
				<li>
					<Link href="/book">Book</Link>
				</li>
				<li>
					<Link href="/login">Login</Link>
				</li>
			</ul>
		</nav>
	);
}
