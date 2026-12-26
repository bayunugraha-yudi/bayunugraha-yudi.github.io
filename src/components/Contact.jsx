import SectionTitle from "./SectionTitle";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
const icons = { email: FaEnvelope, github: FaGithub, linkedin: FaLinkedin, whatsapp: FaWhatsapp };
export default function Contact({ contacts }) {
  return (
    <section id="contact" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="Contact" title="Hubungi Saya" subtitle="Mari berdiskusi tentang hardware, software, atau apapun." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{contacts.map(c => {
          const Icon = icons[c.icon] || FaEnvelope;
          const isExternal = c.href.startsWith("http");
          return <a key={c.label} href={c.href} {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})} className="bg-white rounded-2xl shadow p-5 text-center hover:-translate-y-1 transition"><Icon className="text-3xl text-brand mx-auto" /><h3 className="font-bold mt-2">{c.label}</h3><p className="text-slate-600 text-sm break-all">{c.value}</p></a>;
        })}</div>
      </div>
    </section>
  );
}
