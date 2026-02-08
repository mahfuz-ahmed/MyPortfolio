import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { CaseStudy } from './components/CaseStudy';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AIWidget } from './components/AIWidget';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Main Content */}
      <main className="relative">
        <Hero />
        <Skills />
        <Projects />
        <CaseStudy />
        <Timeline />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating AI Assistant */}
      <AIWidget />
    </div>
  );
}
