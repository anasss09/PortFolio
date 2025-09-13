export const Projects = ({ items }) => (
	<section>
		<h2 className="text-2xl font-bold mb-4">Featured Projects</h2>
		<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
			{items.map((p, idx) => (
				<article key={p.title} className="bg-white rounded-xl p-6 shadow">
					<div className="flex justify-between items-start mb-3">
						<h3 className="text-xl font-bold">{p.title}</h3>
						<span
							className={`px-3 py-1 rounded-full text-sm font-medium ${
								p.status === "Live"
									? "bg-green-100 text-green-800"
									: p.status === "In Progress"
									? "bg-yellow-100 text-yellow-800"
									: "bg-blue-100 text-blue-800"
							}`}
						>
							{p.status}
						</span>
					</div>
					<p className="text-gray-600 mb-3">{p.description}</p>
					<div className="flex flex-wrap gap-2 mb-3">
						{p.tech.map((t, i) => (
							<span
								key={i}
								className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
							>
								{t}
							</span>
						))}
					</div>
					<div className="flex gap-3">
						{p.live && (
							<a
								href={p.live}
								target="_blank"
								rel="noreferrer"
								className="text-sm px-3 py-2 rounded bg-blue-600 text-white"
							>
								Live
							</a>
						)}
						{p.github && (
							<a
								href={p.github}
								target="_blank"
								rel="noreferrer"
								className="text-sm px-3 py-2 rounded bg-gray-800 text-white"
							>
								Code
							</a>
						)}
					</div>
				</article>
			))}
		</div>
	</section>
);
