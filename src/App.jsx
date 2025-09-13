import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Nav } from "./components/Navbar";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Project";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";

export default function App() {
	const [active, setActive] = useState("about");

	const data = {
		name: "Anas Khan",
		title: "MERN Stack Developer",
		avatar: "👨‍💻",
		summary: `🚀 I am a passionate MERN Stack Developer with hands-on experience in building full-stack applications using MongoDB, Express.js, React.js, and Node.js, responsive and user-friendly web applications. Skilled in JWT authentication, MVC architecture, REST APIs, and cloud integrations (Cloudinary, MongoDB Atlas), I focus on writing clean, scalable, and maintainable code.

💻 My Projects:

Food Delivery App – Built with MERN, JWT, and Cloudinary, featuring CRUD on cart, restaurants, and reviews, Payment Integration, profile management, and secure authentication.
🔗 https://food-delivey-nu.vercel.app | 💻 https://github.com/anasss09/FoodDelivey

Chat Application – Real-time chat app using MERN, JWT, and Cloudinary with features like group chats, online status, typing indicators, and general messaging.
🔗 https://chat-app-murex-gamma.vercel.app | 💻 https://github.com/anasss09/ChatApp

E-Commerce Platform – Developed a complete MERN-based store with CRUD on cart, restaurant/product listings, authentication, and secure order flow.
💻 https://github.com/anasss09/E-Commerce

🔧 Tech Skills: MERN Stack | JavaScript (ES6+) | JWT Authentication | MVC Architecture | REST API | Cloudinary | MongoDB Atlas | Tailwind CSS | Git & GitHub | Deployment (Vercel, Render, Netlify)

I enjoy solving problems, learning new technologies, and building projects that deliver real-world value. Currently, I’m looking for opportunities as a Full-Stack / MERN Developer where I can grow and contribute to impactful products.

Thank you!!`,
		metrics: [
			{ label: "Projects Completed", value: "10+" },
			{ label: "Years Experience", value: "3+" },
			{ label: "Happy Clients", value: "10+" },
		],
		skills: [
			{ name: "React", level: 90 },
			{ name: "JavaScript (ES6+)", level: 88 },
			{ name: "Node.js & Express", level: 80 },
			{ name: "MongoDB / Mongoose", level: 78 },
			{ name: "Tailwind CSS / Bootstrap", level: 86 },
			{ name: "Socket.IO / Real-time", level: 75 },
		],
		projects: [
			{
				title: "Chat Application",
				description:
					"Real-time chat app with private/group chats, typing indicators, online status.",
				tech: ["React", "Socket.IO", "Node.js", "MongoDB"],
				status: "Live",
				live: "https://chat-app-murex-gamma.vercel.app/",
				github: "https://github.com/anasss09/ChatApp",
			},
			{
				title: "Food Delivery App",
				description:
					"Full-stack food delivery platform with auth, CRUD on cart/restaurants/reviews, profile and payments.",
				tech: ["React", "Node.js", "MongoDB", "Cloudinary"],
				status: "Live",
				live: "https://food-delivey-nu.vercel.app/",
				github: "https://github.com/anasss09/FoodDelivey",
			},
			{
				title: "E-Commerce (Personal)",
				description:
					"Full-stack e-commerce with admin dashboard and payment integration.",
				tech: ["Express", "Templeting Engines", "Node.js", "MongoDB"],
				status: "Completed",
				github: "https://github.com/anasss09/E-Commerce",
			},
		],
		experience: [
			{
				title: "Trainee – Full-Stack Development",
				company: "Coding Blocks, Delhi",
				period: "02/2025 - 08/2025",
				description: `• Built and deployed full-stack applications using MERN stack.
• Implemented authentication (JWT), REST APIs, and responsive UI with React & Tailwind CSS.
• Deployed production-ready apps on Vercel/Render with Cloudinary integration.
• Acquired foundation in C++ and Data Structures.
• Enhanced problem-solving and coding efficiency with structured DSA practice.`,
			},
			{
				title: "MERN Stack Developer (Freelance / Personal)",
				company: "Self",
				period: "09/2022 - Present",
				description: `• Built and deployed production-ready MERN applications.
• Implemented authentication (JWT), REST APIs, and responsive UIs.
• Integrated cloud services (Cloudinary, MongoDB Atlas) and deployed on Vercel/Render.`,
			},
		],

		contact: {
			email: "anaskhan2209k@gmail.com",
			phone: "+91-7827761258",
			linkedin: "https://www.linkedin.com/in/anas-khan-5b166a287",
			github: "https://github.com/anasss09",
		},
	};

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, [active]);

	return (
		<div className="min-h-screen bg-gray-50 text-gray-900">
			<Header
				name={data.name}
				title={data.title}
				avatarEmoji={data.avatar}
			/>
			<Nav active={active} setActive={setActive} />

			<main className="container mx-auto px-6 py-12">
				{active === "about" && (
					<About summary={data.summary} metrics={data.metrics} />
				)}
				{active === "skills" && <Skills list={data.skills} />}
				{active === "projects" && <Projects items={data.projects} />}
				{active === "experience" && <Experience items={data.experience} />}
				{active === "contact" && <Contact contact={data.contact} />}
			</main>

			<footer className="bg-gray-800 text-white py-6">
				<div className="container mx-auto px-6 text-center opacity-80">
					© {new Date().getFullYear()} {data.name}. Built with React +
					Tailwind.
				</div>
			</footer>
		</div>
	);
}
