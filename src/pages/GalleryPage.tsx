import { motion } from 'motion/react';

const galleryItems = [
  {
    id: 'gallery_1',
    title: 'The Umbrella Canopy',
    image: 'https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/the_umbrella_canopy.jpg'
  },
  {
    id: 'gallery_2',
    title: 'Golden Geisha Bar',
    image: 'https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/golden_geisha_bar.jpg'
  },
  {
    id: 'gallery_3',
    title: 'Bamboo Room',
    image: 'https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/bamboo_room.jpg'
  },
  {
    id: 'gallery_4',
    title: 'The Dragon Den',
    image: 'https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/the_dragon_den.jpg'
  },
  {
    id: 'gallery_5',
    title: 'The Velvet Lounge',
    image: 'https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/the_velvet_lounge.jpg'
  },
  {
    id: 'gallery_6',
    title: 'The Jade Bar',
    image: 'https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/the_jade_bar.jpg'
  }
];

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-24 px-6 relative min-h-screen bg-brand-dark">
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif text-brand-red mb-4">Gallery</h1>
          <div className="w-24 h-1 bg-brand-red mx-auto opacity-50 mb-8"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
            Explore the meticulously designed spaces of LaLaLand, where traditional Asian aesthetics seamlessly blend with modern luxury and vibrant nightlife.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-video overflow-hidden bg-gray-900 border border-white/5"
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-xl font-serif text-brand-red mb-2">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
