import resume from '../resume.pdf'

export const Nav = ({ active, setActive }) => (
  <nav className="bg-white/5 backdrop-blur-sm border-t border-white/10">
    <div className="container mx-auto px-6 py-4 flex gap-3 justify-center flex-wrap">
      {[
        ['about','About','👋'], 
        ['skills','Skills','⚡'], 
        ['projects','Projects','🚀'], 
        ['experience','Experience','💼'], 
        ['contact','Contact','📬']
      ].map(([id,label,ico])=> (
        <button
          key={id}
          onClick={()=>setActive(id)}
          className={`px-4 py-2 rounded-lg transition ${
            active === id 
              ? 'bg-white text-purple-700 shadow-lg' 
              : 'text-black hover:bg-gray-100'
          }`}
        >
          <span className="mr-2">{ico}</span>{label}
        </button>
      ))}
      <a
        href={resume}
        download
        className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
      >
        📄 Download Resume
      </a>
    </div>
  </nav>
);

