export const Header = ({ name, title, avatarEmoji }) => (
  <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-10">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold">{name}</h1>
        <p className="mt-2 text-lg opacity-90">{title}</p>
        <div className="mt-4 text-sm opacity-90">Panipat • BCA, Geeta University</div>
      </div>
      <div className="w-28 h-28 bg-white bg-opacity-10 rounded-full flex items-center justify-center text-5xl">{avatarEmoji}</div>
    </div>
  </header>
);