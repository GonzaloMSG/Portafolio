import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <div className="flex flex-col min-h-screen selection:bg-white/10 selection:text-white">
      <Navbar />
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 md:px-12">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t border-zinc-900 py-12 text-center">
        <p className="text-zinc-600 text-xs tracking-widest uppercase font-medium">
          &copy; {new Date().getFullYear()} Gonzalo Mendoza
        </p>
      </footer>
    </div>
  );
}


export default App;
