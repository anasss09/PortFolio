export const Contact = ({ contact }) => (
  <section>
    <h2 className="text-2xl font-bold mb-4 text-gray-700" >Contact</h2>
    <div className="bg-white rounded-xl p-6 shadow grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 rounded-lg bg-purple-50 text-center">
        <div className="text-2xl">📧</div>
        <div className="font-semibold mt-2 text-gray-700">Email</div>
        <a className="text-purple-600 block mt-1" href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
      <div className="p-4 rounded-lg bg-blue-50 text-center">
        <div className="text-2xl">💼</div>
        <div className="font-semibold mt-2">LinkedIn</div>
        <a className="text-blue-600 block mt-1" href={contact.linkedin} target="_blank" rel="noreferrer">{contact.linkedin}</a>
      </div>
      <div className="p-4 rounded-lg bg-gray-50 text-center">
        <div className="text-2xl">🐙</div>
        <div className="font-semibold mt-2">GitHub</div>
        <a className="text-gray-700 block mt-1" href={contact.github} target="_blank" rel="noreferrer">{contact.github}</a>
      </div>
      <div className="p-4 rounded-lg bg-green-50 text-center">
        <div className="text-2xl">📱</div>
        <div className="font-semibold mt-2">Phone</div>
        <div className="text-green-700 block mt-1">{contact.phone}</div>
      </div>
    </div>
  </section>
);
