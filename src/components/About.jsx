export const About = () => (
	<section className="bg-white rounded-xl p-8 shadow mb-8">
		<h2 className="text-2xl font-bold mb-4">About Me</h2>

		<div className="text-gray-700 leading-relaxed space-y-4">
			<p>
				🚀 I am a passionate <strong>MERN Stack Developer</strong> with
				hands-on experience in building full-stack applications using
				MongoDB, Express.js, React.js, and Node.js. Skilled in JWT
				authentication, MVC architecture, REST APIs, and cloud integrations
				(Cloudinary, MongoDB Atlas), I focus on writing clean, scalable, and
				maintainable code.
			</p>

			<div>
				<h3 className="font-semibold text-lg mb-2">💻 My Projects:</h3>
				<ul className="list-disc pl-6 space-y-2">
					<li>
						<strong>Food Delivery App</strong> – Built with MERN, JWT, and
						Cloudinary, featuring CRUD on cart, restaurants, and reviews,
						Payment Integration, profile management, and secure
						authentication.
						<div className="text-sm">
							🔗{" "}
							<a
								href="https://food-delivey-nu.vercel.app"
								target="_blank"
								rel="noreferrer"
								className="text-blue-600 hover:underline"
							>
								Live
							</a>{" "}
							| 💻{" "}
							<a
								href="https://github.com/anasss09/FoodDelivey"
								target="_blank"
								rel="noreferrer"
								className="text-purple-600 hover:underline"
							>
								Code
							</a>
						</div>
					</li>
					<li>
						<strong>Chat Application</strong> – Real-time chat app using
						MERN, JWT, and Cloudinary with features like group chats,
						online status, typing indicators, and general messaging.
						<div className="text-sm">
							🔗{" "}
							<a
								href="https://chat-app-murex-gamma.vercel.app"
								target="_blank"
								rel="noreferrer"
								className="text-blue-600 hover:underline"
							>
								Live
							</a>{" "}
							| 💻{" "}
							<a
								href="https://github.com/anasss09/ChatApp"
								target="_blank"
								rel="noreferrer"
								className="text-purple-600 hover:underline"
							>
								Code
							</a>
						</div>
					</li>
					<li>
						<strong>E-Commerce Platform</strong> – Complete MERN-based
						store with CRUD on cart, product listings, authentication, and
						secure order flow.
						<div className="text-sm">
							💻{" "}
							<a
								href="https://github.com/anasss09/E-Commerce"
								target="_blank"
								rel="noreferrer"
								className="text-purple-600 hover:underline"
							>
								Code
							</a>
						</div>
					</li>
				</ul>
			</div>

			<div>
				<h3 className="font-semibold text-lg mb-2">🔧 Tech Skills:</h3>
				<p>
					MERN Stack | JavaScript (ES6+) | JWT Authentication | MVC
					Architecture | REST API | Cloudinary | MongoDB Atlas | Tailwind
					CSS | Git & GitHub | Deployment (Vercel, Render, Netlify)
				</p>
			</div>

			<p>
				I enjoy solving problems, learning new technologies, and building
				projects that deliver real-world value. Currently, I’m looking for
				opportunities as a <strong>Full-Stack / MERN Developer</strong>{" "}
				where I can grow and contribute to impactful products.
			</p>

			<p>🙏 Thank you!!</p>
		</div>
	</section>
);
