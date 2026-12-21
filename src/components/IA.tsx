import { motion } from 'framer-motion';

const casos = [
  {
    "contexto": "FEELING · Spring Living",
    "titulo": "Máquina de reels",
    "problema": "Producir reels constantes, en inglés, para vender apartamentos de lujo a compradores extranjeros, sin depender de horas de edición manual.",
    "solucion": "Un sistema donde subo las grabaciones y la IA las edita aplicando la guía de marca: hook, subtítulos, tipografía y color. También genera clips con IA como complemento.",
    "stack": [
      "Claude Code",
      "CapCut",
      "Guía de marca"
    ]
  },
  {
    "contexto": "Sistema propio",
    "titulo": "Segundo cerebro",
    "problema": "El contexto de cada proyecto vivía disperso y cada herramienta de IA arrancaba de cero.",
    "solucion": "Una base de contexto de negocio compartida entre varias herramientas de IA, con rutinas automáticas que la mantienen al día.",
    "stack": [
      "Claude",
      "Claude Code",
      "Rutinas automáticas"
    ]
  },
  {
    "contexto": "Producción audiovisual",
    "titulo": "Video ultrarrealista con IA",
    "problema": "Llevar ideas de marca a video de calidad comercial sin el costo de un rodaje.",
    "solucion": "Flujo de guion, imagen base, video y voz con IA, combinado con 3D en Blender (ej. video de Rumont).",
    "stack": [
      "Higgsfield",
      "Google Flow",
      "ElevenLabs",
      "Blender"
    ]
  }
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true as const },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

export default function IA() {
  return (
    <section id="ia" className="py-32 border-t border-border">
      <div className="container">
        <motion.span {...reveal} className="section-label">// IA y automatización</motion.span>
        <motion.h2
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.1 }}
          className="font-syne font-bold text-text leading-tight mb-16"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        >
          IA aplicada<br />
          <span className="text-grey">a contenido y procesos.</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-3">
          {casos.map((c, i) => (
            <motion.article
              key={c.titulo}
              {...reveal}
              transition={{ ...reveal.transition, delay: 0.15 + i * 0.08 }}
              className="bg-surface border border-border p-8 flex flex-col hover:border-accent transition-colors duration-300"
            >
              <span className="font-mono text-slash text-[0.62rem] tracking-widest uppercase mb-4">{c.contexto}</span>
              <h3 className="font-syne font-bold text-text text-xl leading-tight mb-6">{c.titulo}</h3>
              <div className="space-y-4 mb-8">
                <div className="accent-line">
                  <p className="font-mono text-slash text-[0.62rem] tracking-widest uppercase mb-1">Problema</p>
                  <p className="font-mono text-grey text-xs leading-relaxed">{c.problema}</p>
                </div>
                <div className="accent-line">
                  <p className="font-mono text-slash text-[0.62rem] tracking-widest uppercase mb-1">Solución</p>
                  <p className="font-mono text-grey text-xs leading-relaxed">{c.solucion}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {c.stack.map(s => (
                  <span key={s} className="skill-chip">{s}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
