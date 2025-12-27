export const About = ({ data }) => (
	<section className="space-y-8">
		<div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 shadow-xl">
			<div className="flex items-center mb-6">
				<div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl mr-4">
					<span className="text-2xl">👋</span>
				</div>
				<h2 className="text-3xl font-bold text-gray-800">About Me</h2>
			</div>
			
			<div className="grid md:grid-cols-2 gap-8">
				<div className="space-y-6">
					<p className="text-gray-700 leading-relaxed text-lg">
						🚀 I am a passionate <strong className="text-purple-600">MERN Stack Developer</strong> with 
						hands-on experience in building scalable full-stack applications. I specialize in creating 
						robust solutions using MongoDB, Express.js, React.js, and Node.js.
					</p>
					
					<div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
						<h3 className="font-bold text-xl mb-4 text-gray-800">🎯 Career Objective</h3>
						<p className="text-gray-700">
							Seeking a <strong>Full-Stack Developer</strong> position where I can leverage my 
							technical expertise to build impactful products, contribute to team success, and 
							continue growing in a challenging environment.
						</p>
					</div>
				</div>
				
				<div className="space-y-6">
					<div className="bg-white rounded-xl p-6 shadow border border-gray-100">
						<h3 className="font-bold text-xl mb-4 text-gray-800">🎓 Education</h3>
						<div className="flex items-start">
							<div className="p-2 bg-blue-100 rounded-lg mr-4">
								<span className="text-xl">🏫</span>
							</div>
							<div>
								<h4 className="font-semibold text-gray-800">{data.education.degree}</h4>
								<p className="text-gray-600">{data.education.institution}</p>
								<p className="text-sm text-gray-500">{data.education.year}</p>
							</div>
						</div>
					</div>
					
					<div className="bg-white rounded-xl p-6 shadow border border-gray-100">
						<h3 className="font-bold text-xl mb-4 text-gray-800">📍 Location & Availability</h3>
						<div className="flex items-center space-x-4">
							<div className="p-2 bg-green-100 rounded-lg">
								<span className="text-xl">📍</span>
							</div>
							<div>
								<p className="text-gray-700">{data.contact.location}</p>
								<p className="text-sm text-green-600 font-semibold">🟢 {data.contact.availability}</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		{/* Core Competencies */}
		<div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-8 shadow-xl">
			<h3 className="text-2xl font-bold mb-6 text-gray-800">💪 Core Competencies</h3>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				{[
					{ icon: "⚡", title: "Full-Stack Development", desc: "End-to-end web application development" },
					{ icon: "🔒", title: "Security", desc: "JWT, OAuth, secure API design" },
					{ icon: "🚀", title: "Performance", desc: "Optimized, scalable solutions" },
					{ icon: "🎨", title: "UI/UX Focus", desc: "Responsive, intuitive interfaces" },
					{ icon: "☁️", title: "Cloud Integration", desc: "Deployment & cloud services" },
					{ icon: "🤝", title: "Team Collaboration", desc: "Version control, documentation" }
				].map((comp, idx) => (
					<div key={idx} className="bg-white rounded-xl p-4 shadow border border-gray-100 hover:shadow-md transition">
						<div className="text-2xl mb-2">{comp.icon}</div>
						<h4 className="font-semibold text-gray-800">{comp.title}</h4>
						<p className="text-sm text-gray-600">{comp.desc}</p>
					</div>
				))}
			</div>
		</div>
			
	</section>
);