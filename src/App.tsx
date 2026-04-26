import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoStrip from './components/LogoStrip';
import About from './components/About';
import Projects from './components/Projects';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen selection:bg-brand selection:text-white">
      <Navbar />
      <Hero />
      <LogoStrip />
      <About />
      <Projects />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
}
