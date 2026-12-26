import SectionTitle from "./SectionTitle";
export default function Skills({ skills }) {
  return (
    <section id="skills" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="Skills" title="Tools yang sering Digunakan" subtitle="Software dan teknologi yang saya kuasai" />
        <div className="grid md:grid-cols-3 gap-5">{skills.map(g => (
          <div key={g.title} className="bg-white rounded-2xl shadow p-6">
            <p className="text-3xl">{g.icon}</p><h3 className="font-bold text-xl mt-2">{g.title}</h3>
            <div className="flex flex-wrap gap-2 mt-4">{g.items.map(item => <span key={item} className="bg-slate-100 px-3 py-1 rounded-full text-sm">{item}</span>)}</div>
          </div>))}
        </div>
      </div>
    </section>
  );
}
