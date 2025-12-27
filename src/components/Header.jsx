export const Header = ({ name, title, avatarEmoji, summary }) => (
	<header className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white py-12 md:py-20">
		{/* Animated Background Elements */}
		<div className="absolute inset-0 bg-grid-white/[0.02]"></div>
		<div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full mix-blend-screen blur-3xl animate-blob"></div>
		<div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full mix-blend-screen blur-3xl animate-blob animation-delay-3000"></div>
		<div className="absolute top-1/3 right-1/3 w-64 h-64 bg-indigo-600/10 rounded-full mix-blend-screen blur-3xl animate-blob animation-delay-6000"></div>
		
		{/* Animated Particles */}
		<div className="absolute inset-0 overflow-hidden">
			{[...Array(20)].map((_, i) => (
				<div 
					key={i}
					className="absolute w-1 h-1 bg-white/30 rounded-full"
					style={{
						left: `${Math.random() * 100}%`,
						top: `${Math.random() * 100}%`,
						animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
						animationDelay: `${Math.random() * 2}s`
					}}
				></div>
			))}
		</div>

		<div className="container relative mx-auto px-4 md:px-6">
			<div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
				{/* Left Content */}
				<div className="flex-1 text-center lg:text-left animate-fadeInUp">
					{/* Badge */}
					<div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-md border border-white/10 mb-6 animate-pulse">
						<span className="relative flex h-2 w-2">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
							<span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
						</span>
						<span className="text-sm font-medium">Open to Opportunities</span>
					</div>

					{/* Name with gradient text */}
					<h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 leading-tight">
						<span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-purple-100">
							{name}
						</span>
					</h1>

					{/* Animated Title */}
					<div className="relative inline-block mb-6">
						<div className="text-xl md:text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent animate-gradient">
							{title}
						</div>
						<div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
					</div>

					{/* Summary */}
					<p className="text-lg md:text-xl text-gray-200/90 max-w-2xl mb-8 leading-relaxed">
						{summary}
					</p>

					{/* CTA Buttons */}
					<div className="flex flex-wrap gap-4 justify-center lg:justify-start">
						<a 
							href="https://github.com/anasss09" 
							target="_blank" 
							rel="noopener noreferrer"
							className="group px-6 py-3 bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-lg font-semibold text-white hover:bg-gray-800/50 transition-all duration-300 transform hover:-translate-y-0.5"
						>
							<span className="flex items-center gap-2">
								<svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
									<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
								</svg>
								<span>GitHub</span>
							</span>
						</a>
					</div>

					{/* Quick Stats */}
					<div className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start">
						{[
							{ icon: '🚀', value: '10+', label: 'Projects' },
							{ icon: '💻', value: '100%', label: 'Success Rate' },
							{ icon: '🎯', value: 'MERN', label: 'Specialization' }
						].map((stat, idx) => (
							<div key={idx} className="flex items-center gap-3 group">
								<div className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
									<span className="text-xl">{stat.icon}</span>
								</div>
								<div>
									<div className="text-2xl font-bold">{stat.value}</div>
									<div className="text-sm text-gray-300/80">{stat.label}</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Right Content - Avatar */}
				<div className="relative flex-shrink-0 animate-float">
					{/* Outer Glow */}
					<div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
					
					{/* Avatar Container */}
					<div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-full p-1 shadow-2xl">
						{/* Animated Border */}
						<div className="absolute inset-0 rounded-full p-1">
							<div className="w-full h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin-slow"></div>
						</div>
						
						{/* Avatar Image Container */}
						<div className="relative w-full h-full bg-gradient-to-br from-gray-900 to-black rounded-full overflow-hidden flex items-center justify-center">
							{/* Shine Effect */}
							<div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent"></div>
							
							{/* Avatar */}
							<img 
								src={avatarEmoji} 
								alt={name}
								className="relative z-10 w-4/5 h-4/5 object-contain rounded-full"
								onError={(e) => {
									e.target.onerror = null;
									e.target.style.display = 'none';
									e.target.parentElement.innerHTML = '<div class="text-5xl md:text-6xl">👨‍💻</div>';
								}}
							/>
							
							{/* Decorative Elements */}
							<div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-sm font-bold shadow-lg animate-bounce">
								🚀
							</div>
							<div className="absolute -bottom-2 -left-2 w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-sm font-bold shadow-lg animate-bounce animation-delay-1000">
								💻
							</div>
						</div>
					</div>

					{/* Availability Badge */}
					<div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2 animate-pulse">
						<span className="relative flex h-2 w-2">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
							<span className="relative inline-flex rounded-full h-2 w-2 bg-green-300"></span>
						</span>
						Available for Hire
					</div>

					{/* Tech Badges */}
					<div className="absolute -top-4 left-0 flex gap-2">
						{['React', 'Node.js', 'MongoDB'].map((tech, idx) => (
							<div 
								key={tech}
								className="px-3 py-1 bg-gray-900/80 backdrop-blur-sm border border-white/10 rounded-full text-xs font-medium text-white shadow-lg"
								style={{ animationDelay: `${idx * 200}ms` }}
							>
								{tech}
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Scroll Indicator */}
			<div className="mt-16 flex justify-center animate-bounce">
				<a 
					href="#about" 
					className="group flex flex-col items-center text-gray-300/70 hover:text-white transition-colors"
				>
					<span className="text-sm mb-2">Scroll to explore</span>
					<svg className="w-6 h-6 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
					</svg>
				</a>
			</div>
		</div>

		{/* Bottom Gradient */}
		<div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900/50 to-transparent pointer-events-none"></div>
	</header>
);