import { motion } from 'framer-motion';
import { ChevronRight, Globe2, Terminal, Server, Smartphone, ShieldCheck, BarChart3 } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const services = [
  {
    icon: <Globe2 className="w-8 h-8 text-blue-400" />,
    title: "Desarrollo Web",
    description: "Páginas web impactantes y de alto rendimiento, hechas con las últimas tecnologías para atraer a tu público.",
  },
  {
    icon: <Terminal className="w-8 h-8 text-purple-400" />,
    title: "Software a Medida",
    description: "Soluciones de software personalizadas, pensadas para automatizar y escalar los procesos particulares de tu negocio.",
  },
  {
    icon: <Server className="w-8 h-8 text-pink-400" />,
    title: "Infraestructura Cloud",
    description: "Arquitecturas de servidores robustas y despliegues en la nube garantizando un 99.9% de uptime.",
  },
  {
    icon: <Smartphone className="w-8 h-8 text-cyan-400" />,
    title: "Aplicaciones Móviles",
    description: "Apps nativas y multiplataforma que brindan una experiencia de usuario impecable en cualquier dispositivo.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />,
    title: "Ciberseguridad",
    description: "Auditorías completas e implementaciones de seguridad para blindar tus activos digitales.",
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-orange-400" />,
    title: "Consultoría IT",
    description: "Planificación estratégica y asesoramiento para ayudarte a navegar transformaciones tecnológicas complejas.",
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestra <span className="text-blue-400">Especialidad</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Desarrollamos soluciones de punta a punta. Descubrí cómo todas nuestras capacidades tecnológicas se alinean con tus objetivos comerciales.</p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, idx) => (
            <motion.div key={idx} variants={fadeIn} className="glass-card p-8 rounded-2xl group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300 transform translate-x-4 -translate-y-4 scale-150">
                {service.icon}
              </div>
              <div className="mb-6 bg-slate-800/50 w-16 h-16 rounded-xl flex items-center justify-center border border-slate-700/50">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm mb-6">{service.description}</p>
              <a href="#contact" className="inline-flex items-center text-blue-400 text-sm font-semibold hover:text-blue-300 transition-colors">
                Saber más <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
