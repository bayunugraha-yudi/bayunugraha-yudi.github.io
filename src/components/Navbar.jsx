import { useEffect, useState } from "react";
export default function Navbar({ initials, links }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition ${scrolled ? "bg-white shadow" : "bg-transparent"}`}>
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#home" className="w-10 h-10 rounded-full bg-brand text-white grid place-items-center font-bold">{initials}</a>
        <div className="hidden md:flex gap-6">{links.map(l => <a key={l.href} href={l.href} className="hover:text-brand font-medium">{l.label}</a>)}</div>
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      </nav>
      {open && <div className="md:hidden bg-white border-t px-4 py-3 flex flex-col gap-3">{links.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}</div>}
    </header>
  );
}
