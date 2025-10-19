import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Pakkaran - Kerala Home Services",
  description: "Your one-stop solution for home services in Kerala.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
