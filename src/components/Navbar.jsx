import { useEffect, useState } from 'react';
import resume from '../resume.pdf'

export const Nav = ({ active, setActive }) => {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 50);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<nav className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-white/90 backdrop-blur-sm'}`}>
			<div className="container mx-auto px-4 py-3">
				<div className="flex flex-col md:flex-row justify-between items-center">
					<div className="mb-3 md:mb-0">
						<h2 className="text-xl font-bold text-gray-800">Portfolio</h2>
					</div>
					
					<div className="flex gap-2 flex-wrap justify-center">
						{[
							['about', 'About', '👋'],
							['skills', 'Skills', '⚡'],
							['projects', 'Projects', '🚀'],
							['experience', 'Experience', '💼'],
							['contact', 'Contact', '📬']
						].map(([id, label, ico]) => (
							<button
								key={id}
								onClick={() => setActive(id)}
								className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center ${
									active === id
										? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
										: 'text-gray-700 hover:bg-gray-100'
								}`}
							>
								<span className="mr-2">{ico}</span>
								<span className="hidden sm:inline">{label}</span>
							</button>
						))}
						
						<a
							href={resume}
							download="Anas_Khan_Resume.pdf"
							className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 transition flex items-center"
						>
							<span className="mr-2">📄</span>
							<span className="hidden sm:inline">Download Resume</span>
							<span className="sm:hidden">Resume</span>
						</a>
					</div>
				</div>
			</div>
		</nav>
	);
};