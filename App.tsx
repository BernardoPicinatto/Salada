
import React from 'react';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import Pricing from './components/Pricing';
import Features from './components/Features';
import Showcase from './components/Showcase';
import VideoPreview from './components/VideoPreview';
import DetailGallery from './components/DetailGallery';
import Bonuses from './components/Bonuses';
import Bio from './components/Bio';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Conteúdo de Valor e Demonstração Primeiro */}
      <Features />
      <Showcase />
      <VideoPreview />
      <DetailGallery />
      <Bonuses />
      <Testimonials />
      
      {/* Bloco de Fechamento (Lá embaixo) */}
      <ProblemSection />
      
      {/* Oferta exatamente em cima da Aurora Prado */}
      <Pricing />
      <Bio />
      
      <FAQ />
    </div>
  );
};

export default App;
