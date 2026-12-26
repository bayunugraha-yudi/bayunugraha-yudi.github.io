import { useState } from "react";
import SectionTitle from "./SectionTitle";
import ProjectCard from "./ProjectCard";
export default function Projects({ projects }) {
  const categories = ["All", ...new Set(projects.map(p => p.category))];
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter(p => p.category === active);
  return (
    <section id="projects" className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="My Projects" title="Proyek Saya" subtitle="Beberapa proyek yang pernah saya kerjakan." />
        <div className="flex flex-wrap justify-center gap-2 mb-8">{categories.map(c => <button key={c} onClick={() => setActive(c)} className={`px-4 py-2 rounded-full font-medium ${active === c ? "bg-brand text-white" : "bg-slate-100"}`}>{c}</button>)}</div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{filtered.map(p => <ProjectCard key={p.id} project={p} />)}</div>
      </div>
    </section>
  );
}
