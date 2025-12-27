import { useState } from "react";

// components/Skills.jsx - Enhanced
export const Skills = ({ list }) => {
	const categories = [...new Set(list.map(skill => skill.category))];
	const [selectedCategory, setSelectedCategory] = useState("All");

	const filteredSkills = selectedCategory === "All" 
		? list 
		: list.filter(skill => skill.category === selectedCategory);

	return (
		<section className="space-y-8">
			<div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 shadow-xl">
				<div className="flex items-center justify-between mb-8">
					<div className="flex items-center">
						<div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl mr-4">
							<span className="text-2xl">⚡</span>
						</div>
						<h2 className="text-3xl font-bold text-gray-800">Skills & Technologies</h2>
					</div>
				</div>

				{/* Category Filter */}
				<div className="flex flex-wrap gap-2 mb-8">
					<button
						onClick={() => setSelectedCategory("All")}
						className={`px-4 py-2 rounded-lg transition ${selectedCategory === "All" ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
					>
						All Skills
					</button>
					{categories.map(category => (
						<button
							key={category}
							onClick={() => setSelectedCategory(category)}
							className={`px-4 py-2 rounded-lg transition ${selectedCategory === category ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
						>
							{category}
						</button>
					))}
				</div>

				{/* Skills Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{filteredSkills.map((skill, idx) => (
						<div key={idx} className="bg-white rounded-xl p-6 shadow border border-gray-100 hover:shadow-lg transition">
							<div className="flex justify-between items-center mb-4">
								<h3 className="text-lg font-semibold text-gray-800">{skill.name}</h3>
								<span className="px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-semibold">
									{skill.level}%
								</span>
							</div>
							<div className="mb-2">
								<div className="flex justify-between text-sm text-gray-500 mb-1">
									<span>Beginner</span>
									<span>Expert</span>
								</div>
								<div className="w-full bg-gray-200 rounded-full h-3">
									<div 
										className="h-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-1000"
										style={{ width: `${skill.level}%` }}
									></div>
								</div>
							</div>
							<div className="flex justify-between text-xs text-gray-500 mt-1">
								<span>0%</span>
								<span>50%</span>
								<span>100%</span>
							</div>
							<div className="mt-3 flex justify-between">
								<span className="text-sm text-gray-600">{skill.category}</span>
								<span className="text-sm font-semibold text-purple-600">
									{skill.level >= 90 ? "Expert" : 
									 skill.level >= 75 ? "Advanced" : 
									 skill.level >= 60 ? "Intermediate" : "Beginner"}
								</span>
							</div>
						</div>
					))}
				</div>

				{/* Legend */}
				<div className="mt-8 pt-6 border-t border-gray-200">
					<h4 className="font-semibold text-gray-700 mb-3">Proficiency Levels</h4>
					<div className="flex flex-wrap gap-4">
						<div className="flex items-center">
							<div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded mr-2"></div>
							<span className="text-sm text-gray-600">Expert (90-100%)</span>
						</div>
						<div className="flex items-center">
							<div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-blue-400 rounded mr-2"></div>
							<span className="text-sm text-gray-600">Advanced (75-89%)</span>
						</div>
						<div className="flex items-center">
							<div className="w-4 h-4 bg-gradient-to-r from-purple-300 to-blue-300 rounded mr-2"></div>
							<span className="text-sm text-gray-600">Intermediate (60-74%)</span>
						</div>
					</div>
				</div>
			</div>

			{/* Additional Tech Stack */}
			<div className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-8 shadow-xl">
				<h3 className="text-2xl font-bold mb-6 text-gray-800">🛠️ Additional Tools & Technologies</h3>
				<div className="flex flex-wrap gap-3">
					{[
						"Git", "GitHub", "VS Code", "Postman", "MongoDB Atlas", 
						"Cloudinary", "Vercel", "Render", "Netlify",
						"Redux", "Redux toolkit", "TypeScript"
					].map((tool, idx) => (
						<span key={idx} className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-50 text-gray-700 rounded-lg shadow border border-gray-200">
							{tool}
						</span>
					))}
				</div>
			</div>
		</section>
	);
};