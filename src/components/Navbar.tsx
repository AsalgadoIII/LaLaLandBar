import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Menu', path: '/menu' },
    { name: 'Brunch', path: '#' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Happenings', path: '#' },
    { name: 'Private Events', path: '#' }
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold">
          LALALAND<span className="text-brand-red">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8 text-sm tracking-wider uppercase">
          {navLinks.map((link) => (
            link.path.startsWith('/') ? (
              <Link key={link.name} to={link.path} className="hover:text-brand-red transition-colors">
                {link.name}
              </Link>
            ) : (
              <a key={link.name} href={link.path} className="hover:text-brand-red transition-colors">
                {link.name}
              </a>
            )
          ))}
          <a
            href="#"
            className="border border-white/30 px-6 py-2 hover:bg-white hover:text-black transition-colors"
          >
            Reservations
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-t border-white/10 py-6 px-6 flex flex-col space-y-4 text-sm tracking-wider uppercase">
          {navLinks.map((link) => (
            link.path.startsWith('/') ? (
              <Link key={link.name} to={link.path} className="hover:text-brand-red transition-colors">
                {link.name}
              </Link>
            ) : (
              <a key={link.name} href={link.path} className="hover:text-brand-red transition-colors">
                {link.name}
              </a>
            )
          ))}
          <a
            href="#"
            className="border border-white/30 px-6 py-3 text-center hover:bg-white hover:text-black transition-colors mt-4"
          >
            Reservations
          </a>
        </div>
      )}
    </nav>
  );
}
