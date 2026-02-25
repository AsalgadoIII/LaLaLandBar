import { motion } from 'motion/react';
import { Instagram, Play } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800',
    alt: 'Singapore Sling',
  },
  {
    id: 2,
    type: 'video',
    src: 'https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?auto=format&fit=crop&q=80&w=800',
    alt: 'Japanese Plum Old Fashioned',
  },
  {
    id: 3,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&q=80&w=800',
    alt: 'Mango Mojito',
  },
  {
    id: 4,
    type: 'image',
    src: 'https://images.unsplash.com/photo-1541546006121-5c3bc5e8c7b9?auto=format&fit=crop&q=80&w=800',
    alt: 'Tokyo Rose',
  }
];

export default function SocialGallery() {
  return (
    <section className="py-24 px-6 bg-brand-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Sip & Snack Happy Hour</h2>
          <p className="text-gray-400 text-xs tracking-[0.2em] uppercase">
            Available Every Tuesday - Thursday from 5PM to 8PM
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden bg-gray-900 cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              
              {/* Overlay elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="absolute top-4 left-4 text-white">
                <Instagram size={20} />
              </div>

              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-brand-red transition-colors">
                    <Play size={20} className="ml-1" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
