import { motion } from 'motion/react';

const drinks = [
  {
    id: 'drink_1',
    name: "Singapore Sling",
    ingredients: "Gin, Cherry brandy, Benedictine, Pineapple juice, Lime juice, Bitters, Grenadine, Club soda",
    garnish: "Orange slice, maraschino cherry",
    image: "https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/singapore_sling.jpg"
  },
  {
    id: 'drink_2',
    name: "Asian Pear",
    ingredients: "Chinese baijiu, Maraschino liqueur, Pear liqueur, Pear juice, Lime juice, Agave syrup, Bitters",
    glass: "Frosted glass",
    image: "https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/asian_pear.jpg"
  },
  {
    id: 'drink_3',
    name: "Mango Mojito",
    ingredients: "White rum, Mint leaves, Lime wedges, Simple syrup, Mango nectar, Club soda",
    image: "https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/mango_mojito.jpg"
  },
  {
    id: 'drink_4',
    name: "Sabai Sabai (Thai Welcome Drink)",
    ingredients: "Sweet Thai basil, Mekhong, Lemon juice, Syrup, Club soda",
    image: "https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/sabai_sabai_(thai_welcome_drink).jpg"
  },
  {
    id: 'drink_5',
    name: "Tokyo Rose",
    ingredients: "Sake, Peach schnapps, Orange juice, Cranberry juice",
    image: "https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/tokyo_rose.jpg"
  },
  {
    id: 'drink_6',
    name: "Japanese Plum Old Fashioned",
    ingredients: "Japanese whiskey, Umeshu (plum wine), Bitters",
    garnish: "Orange",
    image: "https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/japanese_plum_old_fashioned.jpg"
  },
  {
    id: 'drink_7',
    name: "Baijiu Berry Sour",
    ingredients: "Baijiu spirit, Lemon juice, Raspberry syrup, Herbal liqueur, Egg white (for a frothy finish)",
    image: "https://raw.githubusercontent.com/AsalgadoIII/Bar-Images/main/baijiu_berry_sour.jpg"
  }
];

export default function MenuPage() {
  return (
    <div className="pt-32 pb-24 px-6 relative min-h-screen">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=2000" 
          alt="Asian Lanterns" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-dark/80 to-brand-dark"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif text-brand-red mb-4">Signature Drinks</h1>
          <div className="w-24 h-1 bg-brand-red mx-auto opacity-50"></div>
        </motion.div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {drinks.map((drink, index) => (
            <motion.div 
              key={drink.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border border-brand-red/30 bg-black/40 backdrop-blur-sm hover:border-brand-red transition-colors duration-300 flex flex-col overflow-hidden group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-900 group/img">
                <img 
                  src={drink.image} 
                  alt={drink.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-2xl font-serif text-brand-red mb-1">{drink.name}</h3>
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col justify-between">
                <p className="text-gray-300 text-sm leading-relaxed mb-4 font-light tracking-wide">
                  {drink.ingredients}
                </p>
                {(drink.garnish || drink.glass) && (
                  <div className="text-xs text-gray-500 uppercase tracking-widest border-t border-white/10 pt-4 mt-auto">
                    {drink.garnish && <span className="block mb-1">Garnish: {drink.garnish}</span>}
                    {drink.glass && <span className="block">Glass: {drink.glass}</span>}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
