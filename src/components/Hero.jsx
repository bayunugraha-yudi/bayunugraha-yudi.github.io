export default function Hero({ profile }) {
  return (
    <section id="home" className="pt-28 pb-16 bg-linear-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-brand font-semibold">{profile.role}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-2">Hi, I'm {profile.name} 👋</h1>
          <p className="text-slate-600 mt-4 text-lg">{profile.tagline}</p>
          <div className="flex gap-3 mt-6">
            <a href={profile.cvLink} className="bg-brand text-white px-5 py-3 rounded-full font-semibold">Download CV</a>
            <a href="#projects" className="border border-brand text-brand px-5 py-3 rounded-full font-semibold">View Projects</a>
          </div>
          <p className="text-sm text-slate-500 mt-4">📍 {profile.location} • ✉️ {profile.email}</p>
        </div>
        <div className="flex justify-center">
          {profile.photo ? <img src={profile.photo} alt={profile.name} className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-8 border-white shadow-xl" />
          : <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-linear-to-br from-blue-500 to-cyan-400 grid place-items-center text-white text-7xl font-bold shadow-xl">{profile.initials}</div>}
        </div>
      </div>
    </section>
  );
}
