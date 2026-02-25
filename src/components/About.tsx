import { motion } from 'motion/react';

export default function About() {
  return (
    <section className="py-32 px-6 bg-[#111] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-serif mb-8"
        >
          A Dynamic Two-Level Experience
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 leading-relaxed mb-12 text-sm md:text-base max-w-3xl mx-auto"
        >
          Drawing strong inspiration from traditional Asian aesthetics and modern nightlife, LaLaLand is a dynamic space designed to transport you. Look up to see a breathtaking canopy of colorful paper umbrellas and a majestic dragon sculpture suspended above the room. The custom interior features a mix of plush green velvet armchairs, red patterned seating, and striking golden murals, creating the ultimate moody and luxurious platform to see and be seen.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="#"
            className="inline-block bg-brand-red text-white px-8 py-3 uppercase tracking-widest text-sm hover:bg-red-800 transition-colors"
          >
            View Gallery
          </a>
        </motion.div>
      </div>
    </section>
  );
}
