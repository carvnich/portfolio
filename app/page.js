"use client";

import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Navbar from "@/components/navbar";
import Projects from "@/components/projects";
import Services from "@/components/services";

export default function Home() {
	return (
		<>
			<Navbar />
			<Header />
			<About />
			<Services />
			<Projects />
			<Contact />
			<Footer />
		</>
	);
}
