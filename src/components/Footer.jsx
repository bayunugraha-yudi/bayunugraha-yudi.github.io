export default function Footer({ name }) {
  return <footer className="bg-slate-900 text-white py-8"><div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3"><p>© {new Date().getFullYear()} {name}. All rights reserved.</p><a href="#home" className="text-blue-300 font-semibold">Back to top ↑</a></div></footer>;
}
