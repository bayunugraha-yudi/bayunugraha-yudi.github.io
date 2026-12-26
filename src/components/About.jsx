import SectionTitle from "./SectionTitle";
function StatCard({ value, label }) { return <div className="bg-white rounded-2xl shadow p-5 text-center"><p className="text-3xl font-bold text-brand">{value}</p><p className="text-slate-600 text-sm mt-1">{label}</p></div>; }
export default function About({ paragraphs, stats, focusAreas, domains }) {
  return (
    <section id="about" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="About Me" title="Guru TKJ | Teknisi Laptop & Komputer" subtitle="Melayani Service Hardware, Software, Upgrade & Troubleshooting" />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 text-slate-700 leading-relaxed">{paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            <div className="flex flex-wrap gap-2 pt-2">{domains.map(d => <span key={d} className="bg-blue-100 text-brand px-3 py-1 rounded-full text-sm font-medium">{d}</span>)}</div>
          </div>
          <div>
            <div className="grid grid-cols-3 gap-3">{stats.map(s => <StatCard key={s.label} {...s} />)}</div>
            <div className="space-y-3 mt-4">{focusAreas.map(f => <div key={f.number} className="bg-white rounded-2xl shadow p-5 flex gap-4"><span className="text-brand font-bold">{f.number}</span><div><h3 className="font-bold">{f.title}</h3><p className="text-slate-600 text-sm">{f.description}</p></div></div>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
