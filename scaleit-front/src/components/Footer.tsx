import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-800/50 bg-slate-950/80 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6 cursor-pointer opacity-80 hover:opacity-100 transition-opacity">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                S
              </div>
              <span className="text-xl font-bold tracking-tight">Scale<span className="text-blue-400">IT</span></span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6 text-sm leading-relaxed">
              Agencia digital especializada en software a medida, sistemas corporativos y aplicaciones web de alto rendimiento para Argentina y el mundo.
            </p>
            <div className="flex gap-4 text-slate-400">
              <a href="#" className="hover:text-blue-400 transition-colors"><Mail className="w-5 h-5"/></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Phone className="w-5 h-5"/></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><MapPin className="w-5 h-5"/></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Soluciones</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Desarrollo Web</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Software a Medida</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Infraestructura Cloud</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Aplicaciones Móviles</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Compañía</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Acerca de Nostros</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Carreras</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Casos de Éxito</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contacto</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800/50 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>&copy; {new Date().getFullYear()} Agencia ScaleIT. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-400">Política de Privacidad</a>
            <a href="#" className="hover:text-slate-400">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
