import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
	variable: "--font-outfit",
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

const ovo = Ovo({
	variable: "--font-ovo",
	subsets: ["latin"],
	weight: ["400"],
});

export default function RootLayout({ children }) {
	return (
		<html lang="en" className="scroll-smooth" suppressHydrationWarning>
			<body className={`${outfit.variable} ${ovo.variable} font-outfit antialiased leading-8 overflow-x-hidden`}>
				{children}
			</body>
		</html>
	);
};