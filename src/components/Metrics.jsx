export const Metrics = ({ metrics }) => (
	<section className="container mx-auto px-4 py-8 md:px-6">
		<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
			{metrics.map((metric, index) => (
				<div key={index} className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
					<div className="text-3xl mb-2">{metric.icon}</div>
					<div className="text-2xl md:text-3xl font-bold text-gray-800">{metric.value}</div>
					<div className="text-gray-600 text-sm md:text-base">{metric.label}</div>
				</div>
			))}
		</div>
	</section>
);