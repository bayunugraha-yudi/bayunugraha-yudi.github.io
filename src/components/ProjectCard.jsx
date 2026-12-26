import LikeButton from "./LikeButton";
export default function ProjectCard({ project }) {
  return (
    <article className="bg-white rounded-2xl shadow overflow-hidden flex flex-col">
      {project.image ? <img src={project.image} alt={project.title} className="aspect-video object-cover w-full" />
      : <div className={`aspect-video bg-linear-to-br ${project.color} grid place-items-center text-white text-4xl font-bold`}>{project.title[0]}</div>}
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-semibold bg-blue-100 text-brand px-2 py-1 rounded-full w-fit">{project.category}</span>
        <h3 className="font-bold text-lg mt-2">{project.title}</h3>
        <p className="text-slate-600 text-sm mt-1 flex-1">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">{project.tags.map(t => <span key={t} className="bg-slate-100 text-xs px-2 py-1 rounded-full">{t}</span>)}</div>
        <div className="flex justify-between items-center mt-4 pt-4 border-t"><LikeButton /><span className="text-brand font-semibold text-sm">View details →</span></div>
      </div>
    </article>
  );
}