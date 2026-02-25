import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SocialGallery from './components/SocialGallery';
import Footer from './components/Footer';
import MenuPage from './pages/MenuPage';
import GalleryPage from './pages/GalleryPage';
import GeneratorPage from './pages/GeneratorPage';

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <SocialGallery />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-red selection:text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/generator" element={<GeneratorPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
