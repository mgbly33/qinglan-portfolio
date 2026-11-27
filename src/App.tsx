import React from 'react';
import { AppProvider } from './context/AppContext';
import { QinglvLandscapeCanvas } from './components/art/QinglvLandscapeCanvas';
import { InkRippleLayer } from './components/art/InkRippleLayer';
import { InkBrushCanvas } from './components/art/InkBrushCanvas';
import { AmbientSoundEngine } from './components/art/AmbientSoundEngine';
import { OpeningCurtain } from './components/art/OpeningCurtain';
import { XuanPaperTexture } from './components/ui/XuanPaperTexture';
import { InkToastAndWave } from './components/ui/InkToast';
import { CommandPalette } from './components/ui/CommandPalette';
import { ScrollHeader } from './components/layout/ScrollHeader';
import { ScrollCompass } from './components/layout/ScrollCompass';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ExhibitionSection } from './components/sections/ExhibitionSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { AboutSection } from './components/sections/AboutSection';
import { CommissionSection } from './components/sections/CommissionSection';

const PortfolioScrollContent: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* First-visit minimalist scroll-unfurl entrance */}
      <OpeningCurtain />

      {/* Living Song-Dynasty Ridged-fBM Qinglv Shan-Shui Canvas 2.0 */}
      <QinglvLandscapeCanvas />

      {/* GPU-Cached Archival Xuan-Paper Grain Overlay */}
      <XuanPaperTexture />

      {/* Event-Driven Desktop Poetic Ink-Wash Ripples */}
      <InkRippleLayer />

      {/* Interactive Brush Painting Canvas & Postcard Exporter */}
      <InkBrushCanvas />

      {/* Procedural Web Audio Pentatonic Ambient Soundscape */}
      <AmbientSoundEngine />

      {/* Floating Scroll Header & Right-Edge Chapter Compass */}
      <ScrollHeader />
      <ScrollCompass />

      {/* Six-Act Digital Scroll Narrative (Native Hardware Compositor Scrolling) */}
      <main className="relative z-10">
        <HeroSection />
        <ExhibitionSection />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <CommissionSection />
      </main>

      <Footer />

      {/* Global Command Palette (⌘K) & Cinnabar Toasts */}
      <CommandPalette />
      <InkToastAndWave />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <PortfolioScrollContent />
    </AppProvider>
  );
};

export default App;
