import { motion } from 'framer-motion';

const casos = [
  {
    "contexto": "FEELING · Spring Living",
    "titulo": "Reels machine",
    "problema": "Producing a steady flow of English-language reels to sell luxury apartments to foreign buyers, without hours of manual editing.",
    "solucion": "A system where I upload raw footage and AI edits it using the brand guide: hook, subtitles, typography and color. It also generates AI clips as a complement.",
    "stack": [
      "Claude Code",
      "CapCut",
      "Brand guide"
    ]
  },
  {
    "contexto": "Own system",
    "titulo": "Second brain",
    "problema": "Project context was scattered, and every AI tool started from scratch.",
    "solucion": "A shared business-context base used by several AI tools, kept up to date by automated routines.",
    "stack": [
      "Claude",
      "Claude Code",
      "Automated routines"
    ]
  },
  {
    "contexto": "Audiovisual production",
    "titulo": "Ultra-realistic AI video",
    "problema": "Turning brand ideas into commercial-quality video without the cost of a shoot.",
    "solucion": "A script, base image, video and voice pipeline with AI, combined with 3D in Blender (e.g. the Rumont video).",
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
    <section id="ai" className="py-32 border-t border-border">
      <div className="container">
        <motion.span {...reveal} className="section-label">// AI & automation</motion.span>
        <motion.h2
          {...reveal}
          transition={{ ...reveal.transition, delay: 0.1 }}
          className="font-syne font-bold text-text leading-tight mb-16"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        >
          AI applied<br />
          <span className="text-grey">to content and processes.</span>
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
                  <p className="font-mono text-slash text-[0.62rem] tracking-widest uppercase mb-1">Problem</p>
                  <p className="font-mono text-grey text-xs leading-relaxed">{c.problema}</p>
                </div>
                <div className="accent-line">
                  <p className="font-mono text-slash text-[0.62rem] tracking-widest uppercase mb-1">Solution</p>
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
