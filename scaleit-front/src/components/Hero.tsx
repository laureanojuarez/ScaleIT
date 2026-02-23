import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col justify-center min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Soluciones IT de Nueva Generación</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-tight"
        >
          Escalá tu negocio <br className="hidden md:block"/> con <span className="gradient-text">Tecnología Premium</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-light mb-12"
        >
          Transformamos visiones en realidad. Desde plataformas web de vanguardia hasta robustos sistemas empresariales, ScaleIT te ofrece software a medida diseñado para crecer con vos.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a href="#services" className="px-8 py-4 rounded-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold text-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:scale-105 transition-all duration-300 flex items-center gap-2">
            Mirá nuestras soluciones <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#contact" className="px-8 py-4 rounded-full border border-slate-700 bg-slate-900/50 hover:bg-slate-800 text-white font-semibold text-lg transition-all duration-300 flex items-center gap-2">
            Agendá una consulta
          </a>
        </motion.div>
      </div>
    </section>
  );
}
