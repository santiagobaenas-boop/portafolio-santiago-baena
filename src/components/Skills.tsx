import { motion } from 'framer-motion';

const grupos = [
  {
    "titulo": "IA y automatización",
    "items": [
      "Claude",
      "Claude Code",
      "Agentes y flujos con IA",
      "Edición de video con código",
      "Remotion"
    ]
  },
  {
    "titulo": "Video e imagen con IA",
    "items": [
      "Higgsfield",
      "Google Flow",
      "Kling",
      "Seedance",
      "Midjourney",
      "Nano Banana",
      "ElevenLabs"
    ]
  },
  {
    "titulo": "3D y motion",
    "items": [
      "Blender",
      "Previs",
      "Animación 3D",
      "Motion graphics"
    ]
  },
  {
    "titulo": "Contenido",
    "items": [
      "Estrategia de redes",
      "Guion",
      "Edición de video",
      "Premiere Pro",
      "CapCut",
      "Meta Ads"
    ]
  },
  {
    "titulo": "Diseño",
    "items": [
      "Diseño de producto",
      "Branding",
      "Manual de marca",
      "Identidad visual",
      "Dirección de arte",
      "SolidWorks",
      "Illustrator"
    ]
  },
  {
    "titulo": "Negocio",
    "items": [
      "Ventas",
      "Atención de clientes",
      "Dirección comercial",
      "Inglés"
    ]
  }
];

export default function Skills() {
  return (
    <section className="py-20 border-t border-border">
      <div className="container">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-label"
        >
          // Skills
        </motion.span>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
          {grupos.map((g, gi) => (
            <motion.div
              key={g.titulo}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.06 * gi, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-mono text-[0.65rem] tracking-widest uppercase text-slash mb-4">{g.titulo}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map(skill => (
                  <span key={skill} className="skill-chip">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
