export const Experience = ({ items }) => (
  <section>
    <h2 className="text-2xl font-bold mb-4">Work Experience</h2>
    <div>
      {items.map((e,idx)=> (
        <div key={e.title+idx} className="bg-white rounded-xl p-6 shadow mb-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold">{e.title}</h3>
            <span className="text-purple-600 font-semibold">{e.period}</span>
          </div>
          <h4 className="text-lg text-gray-700 mb-2">{e.company}</h4>
          <p className="text-gray-600">{e.description}</p>
        </div>
      ))}
    </div>
  </section>
);
