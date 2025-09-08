import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Website của tôi - Học Next.js",
	description: "Website đầu tiên với Next.js, Tailwind CSS và shadcn/ui",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="vi">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}>
				<Navigation />
				<main className="min-h-screen">{children}</main>
				<footer className="bg-gray-900 text-white py-8 mt-16">
					<div className="max-w-6xl mx-auto px-4 text-center">
						<p>&copy; 2024 Website của tôi. Được tạo với Next.js và Tailwind CSS.</p>
					</div>
				</footer>
			</body>
		</html>
	);
}
