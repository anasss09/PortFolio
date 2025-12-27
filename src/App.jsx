import { useEffect, useState, useRef } from "react";
import { Header } from "./components/Header";
import { Nav } from "./components/Navbar";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Project";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Metrics } from "./components/Metrics";
import image from '../public/image.jpg';

export default function App() {
	const [active, setActive] = useState("about");
	const [isVisible, setIsVisible] = useState(false);
	const mainRef = useRef(null);

	const data = {
		name: "Anas Khan",
		title: "MERN Stack Developer",
		avatar: image,
		summary: "Passionate MERN Stack Developer building scalable web applications",
		metrics: [
			{ label: "Projects Completed", value: "10+", icon: "🚀" },
			{ label: "Technologies", value: "15+", icon: "⚡" },
			{ label: "Code Commits", value: "500+", icon: "💻" },
			{ label: "Learning Hours", value: "2000+", icon: "📚" },
		],
		skills: [
			{ name: "React", level: 90, category: "Frontend" },
			{ name: "JavaScript (ES6+)", level: 88, category: "Language" },
			{ name: "Node.js & Express", level: 80, category: "Backend" },
			{ name: "MongoDB", level: 78, category: "Database" },
			{ name: "Tailwind CSS", level: 86, category: "Styling" },
			{ name: "Socket.IO", level: 75, category: "Real-time" },
			{ name: "REST API", level: 85, category: "API" },
			{ name: "JWT Authentication", level: 82, category: "Security" },
			{ name: "Git & GitHub", level: 88, category: "Tools" },
			{ name: "Cloud Deployment", level: 80, category: "DevOps" },
		],
		projects: [
			{
				title: "Chat Application",
				description: "Real-time chat app with private/group chats, typing indicators, and online status. Features include message history, user authentication, and file sharing capabilities.",
				tech: ["React", "Socket.IO", "Node.js", "MongoDB", "JWT"],
				status: "Live",
				live: "https://chatapplication-o9yb.onrender.com/",
				github: "https://github.com/anasss09/ChatApp",
				highlights: ["Real-time messaging", "Group chat functionality", "User presence indicators"]
			},
			{
				title: "Food Delivery Platform",
				description: "Full-stack food delivery platform with restaurant management, cart system, payment integration, and review system. Supports multi-vendor operations.",
				tech: ["React", "Node.js", "MongoDB", "Cloudinary", "Stripe API"],
				status: "Live",
				live: "https://food-delivey-nu.vercel.app/",
				github: "https://github.com/anasss09/FoodDelivey",
				highlights: ["Payment integration", "Cart management", "Restaurant dashboard"]
			},
			{
				title: "AI Chatbot Integration",
				description: "Intelligent chatbot powered by OpenAI API with conversation history, sentiment analysis, and customizable responses.",
				tech: ["React", "Node.js", "OpenAI API", "MongoDB", "Express"],
				status: "Completed",
				github: "https://github.com/anasss09/AI-integrated-Chatbot",
				highlights: ["AI-powered responses", "Context preservation", "Multi-language support"]
			},
			{
				title: "E-Commerce Platform",
				description: "Complete online shopping solution with admin panel, inventory management, order processing, and customer analytics.",
				tech: ["React", "Express", "MongoDB", "Redux", "JWT"],
				status: "Completed",
				github: "https://github.com/anasss09/E-Commerce",
				highlights: ["Admin dashboard", "Inventory management", "Order tracking"]
			},
		],
		experience: [
			{
				title: "Full-Stack Development Trainee",
				company: "Coding Blocks, Delhi",
				period: "Feb 2025 - August 2025",
				description: "Intensive training in MERN stack development and data structures",
				achievements: [
					"Built and deployed 5+ full-stack applications using MERN stack",
					"Implemented secure authentication systems with JWT",
					"Developed responsive UIs with React and Tailwind CSS",
					"Gained proficiency in data structures and algorithms",
					"Deployed applications on Vercel and Render with CI/CD"
				],
				logo: "🏢"
			},
		],
		contact: {
			email: "anaskhan2209k@gmail.com",
			phone: "+91-7827761258",
			linkedin: "https://www.linkedin.com/in/anas-khan-5b166a287",
			github: "https://github.com/anasss09",
			location: "Delhi, India",
			availability: "Available for opportunities"
		},
		education: {
			degree: "Bachelor of Computer Applications",
			institution: "Geeta University",
			year: "2022-2025",
			achievements: ["Specialization in Web Technologies", "Runner up Web page competition"]
		}
	};

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					setIsVisible(true);
				}
			},
			{ threshold: 0.1 }
		);

		if (mainRef.current) {
			observer.observe(mainRef.current);
		}

		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, [active]);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 text-gray-900">
			<Header
				name={data.name}
				title={data.title}
				avatarEmoji={data.avatar}
				summary={data.summary}
			/>
			
			<Nav active={active} setActive={setActive} />
			
			{active === "about" && <Metrics metrics={data.metrics} />}

			<main ref={mainRef} className="container mx-auto px-4 py-8 md:px-6 md:py-12">
				<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
					{active === "about" && <About data={data} />}
					{active === "skills" && <Skills list={data.skills} />}
					{active === "projects" && <Projects items={data.projects} />}
					{active === "experience" && <Experience items={data.experience} />}
					{active === "contact" && <Contact contact={data.contact} />}
				</div>
			</main>

			<button
				onClick={scrollToTop}
				className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50"
				aria-label="Scroll to top"
			>
				⬆️
			</button>

			<footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-8">
				<div className="container mx-auto px-6">
					<div className="flex flex-col md:flex-row justify-between items-center">
						<div className="mb-4 md:mb-0">
							<h3 className="text-xl font-bold mb-2">{data.name}</h3>
							<p className="opacity-80">{data.title}</p>
							<p className="text-sm opacity-60 mt-2">© {new Date().getFullYear()} All rights reserved</p>
						</div>
						
						<div className="flex space-x-4">
							<a href={data.contact.github} target="_blank" rel="noreferrer" 
							   className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition">
								<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
									<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
								</svg>
							</a>
							<a href={data.contact.linkedin} target="_blank" rel="noreferrer" 
							   className="p-2 bg-blue-700 rounded-lg hover:bg-blue-600 transition">
								<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
									<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
								</svg>
							</a>
						</div>
					</div>
					<div className="text-center mt-6 pt-6 border-t border-gray-700">
						<p className="opacity-80">Built with ❤️ using React + Tailwind CSS</p>
						<p className="text-sm opacity-60 mt-2">Open to opportunities • Available for freelance work</p>
					</div>
				</div>
			</footer>
		</div>
	);
}