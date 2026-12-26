export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <p className="text-brand font-semibold tracking-widest text-sm uppercase">{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-bold mt-2">{title}</h2>
      {subtitle && <p className="text-slate-600 mt-3">{subtitle}</p>}
    </div>
  );
}
