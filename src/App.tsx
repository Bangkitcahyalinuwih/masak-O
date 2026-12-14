import { Navbar } from './components/Navbar';
import { TextLoopRibbon } from './components/TextLoopRibbon';
import { CreatorFooterSection } from './sections/CreatorFooterSection';
import { DefineSection } from './sections/DefineSection';
import { EmpathizeSection } from './sections/EmpathizeSection';
import { HeroSection } from './sections/HeroSection';
import { IdeateSection } from './sections/IdeateSection';
import { OverviewSection } from './sections/OverviewSection';
import { PrototypeSection } from './sections/PrototypeSection';
import { TestSection } from './sections/TestSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#121215] text-[#212529] antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#D9385A] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Lompat ke konten utama
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <OverviewSection />
        <EmpathizeSection />
        <DefineSection />
        <IdeateSection />
        <TextLoopRibbon />
        <PrototypeSection />
        <TestSection />
      </main>

      <CreatorFooterSection />
    </div>
  );
}

export default App;
