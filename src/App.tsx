import FloatingNav from './components/FloatingNav';
import HeroSection from './components/HeroSection';
import BentoFeatures from './components/BentoFeatures';
import SpecsSection from './components/SpecsSection';

function App() {
  return (
    <main className="w-full min-h-screen bg-stone-50 selection:bg-emerald-200 selection:text-emerald-950">
      <FloatingNav />
      <HeroSection />
      <BentoFeatures />
      <SpecsSection />

      {/* Simple Footer */}
      <footer className="w-full bg-zinc-950 py-12 px-6">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm font-medium">© 2026 Lenovo. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <span className="text-zinc-600 text-sm hover:text-white cursor-pointer transition-colors">Privacidade</span>
            <span className="text-zinc-600 text-sm hover:text-white cursor-pointer transition-colors">Termos</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
