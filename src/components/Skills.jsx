export const Skills = ({ list }) => (
  <section>
    <h2 className="text-2xl font-bold mb-4">Skills & Technologies</h2>
    <div className="bg-white rounded-xl p-6 shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {list.map((s,idx)=> (
          <div key={s.name}>
            <div className="flex justify-between mb-2"><div className="font-medium">{s.name}</div><div className="font-semibold text-purple-600">{s.level ? s.level + '%' : ''}</div></div>
            <div className="w-full bg-gray-200 rounded-full h-2"><div className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" style={{width: s.level? `${s.level}%` : '60%'}}></div></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);