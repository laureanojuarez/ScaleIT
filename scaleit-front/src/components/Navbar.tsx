export default function Navbar() {
  return (
    <nav className="glass fixed top-0 w-full z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/30">
              S
            </div>
            <span className="text-2xl font-bold tracking-tight">Scale<span className="text-blue-400">IT</span></span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Servicios</a>
            <a href="#why-us" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Por qué nosotros</a>
            <a href="#portfolio" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Portafolio</a>
            <a href="#contact" className="px-5 py-2.5 rounded-full bg-blue-600/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-300 text-sm font-semibold shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] block">
              Contactanos
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
