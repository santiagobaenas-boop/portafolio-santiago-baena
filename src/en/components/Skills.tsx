import { motion } from 'framer-motion';

const grupos = [
  {
    "titulo": "AI & automation",
    "items": [
      "Claude",
      "Claude Code",
      "AI agents & workflows",
      "Code-based video editing",
      "Remotion"
    ]
  },
  {
    "titulo": "AI video & image",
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
    "titulo": "3D & motion",
    "items": [
      "Blender",
      "Previs",
      "3D Animation",
      "Motion graphics"
    ]
  },
  {
    "titulo": "Content",
    "items": [
      "Social media strategy",
      "Scriptwriting",
      "Video editing",
      "Premiere Pro",
      "CapCut",
      "Meta Ads"
    ]
  },
  {
    "titulo": "Design",
    "items": [
      "Product design",
      "Branding",
      "Brand manual",
      "Visual identity",
      "Art direction",
      "SolidWorks",
      "Illustrator"
    ]
  },
  {
    "titulo": "Business",
    "items": [
      "Sales",
      "Client service",
      "Commercial management",
      "Spanish & English"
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
