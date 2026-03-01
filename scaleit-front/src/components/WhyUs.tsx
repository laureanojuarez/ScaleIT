import { motion } from 'framer-motion';
import { Code2, Zap } from 'lucide-react';

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 relative z-10 border-t border-slate-800/50 bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Por qué elegir a <br/><span className="gradient-text">ScaleIT?</span></h2>
            <p className="text-slate-400 mb-8 text-lg">
              No nos limitamos a escribir código; construimos activos digitales duraderos. Nuestro enfoque combina una extensa experiencia técnica con un profundo entendimiento de los fundamentos de negocio clave en Argentina y la región.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Calidad sin Compromisos", desc: "Arquitectura limpia y pruebas rigurosas garantizan que tus sistemas escalen con máxima seguridad." },
                { title: "Ejecución Ágil", desc: "Iteraciones rápidas y reportes transparentes te mantienen en control total sobre la hoja de ruta del proyecto." },
                { title: "Tecnología a Prueba de Futuro", desc: "Usamos frameworks modernos en la industria para que tu software no se convierta en código heredado obsoleto en pocos años." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 shrink-0 w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                    <Code2 className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          
        </div>
      </div>
    </section>
  );
}
