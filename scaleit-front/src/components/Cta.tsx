import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Cta() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-12 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px]" />
          
          <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">¿Listo para acelerar tu <br/> transformación digital?</h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto relative z-10">
            Hablemos sobre cómo nuestras capacidades técnicas pueden resolver tus desafíos comerciales más difíciles. Tu próximo gran logro tecnológico empieza acá mismo.
          </p>
          
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-slate-900 font-bold hover:bg-slate-200 hover:scale-105 transition-all duration-300 relative z-10 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Empezar una Charla <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
