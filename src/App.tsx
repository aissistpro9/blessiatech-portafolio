import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { CoverAndIntro } from './components/CoverAndIntro';
import { AgentsSection } from './components/AgentsSection';
import { ValueSection } from './components/ValueSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const [preselected, setPreselected] = useState<string | null>(null);

  const handleSelectAndScroll = (label: string) => {
    setPreselected(label);
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE] text-[#14213D]">
      <Navbar />
      <main>
        <CoverAndIntro />
        <AgentsSection onSelectAgent={handleSelectAndScroll} />
        <ValueSection />
        <ServicesSection onSelectService={handleSelectAndScroll} />
      </main>
      <ContactFooter preselected={preselected} />
    </div>
  );
}

export default App;
