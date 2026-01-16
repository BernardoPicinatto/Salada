
import React from 'react';

const Hero: React.FC = () => {
  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#a6b38d] pt-4 pb-12 px-4 flex flex-col items-center">
      <div className="max-w-5xl w-full">
        <div className="mb-4 md:mb-6">
          <img 
            src="https://i.ibb.co/jkFG42NL/saladas.png" 
            alt="Saladas no Pote Branding" 
            className="w-full max-w-xl mx-auto block"
          />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left space-y-6">
            <h1 className="text-3xl md:text-5xl font-black text-[#333] leading-[1.1] uppercase tracking-tighter">
              60 RECEITAS DE <br /> 
              <span className="text-[#556b2f]">SALADAS NO POTE</span> <br /> 
              QUE NÃO MURCHAM!
            </h1>
            
            <p className="text-lg md:text-xl font-bold text-[#444] uppercase tracking-tight">
              O segredo para ter saúde e praticidade <br className="hidden md:block" /> com conservação de até 7 dias.
            </p>

            <div className="flex justify-center md:justify-start">
              <button 
                onClick={scrollToPricing}
                className="bg-[#556b2f] text-white text-xl md:text-2xl font-black py-5 px-10 rounded-xl shadow-[0_10px_20px_rgba(0,0,0,0.2)] hover:bg-[#3d4d22] transition-all hover:scale-105 active:scale-95 uppercase tracking-wide w-full max-w-md md:max-w-sm text-center block"
              >
                QUERO AS RECEITAS AGORA!
              </button>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-[320px] md:max-w-md">
              <img 
                src="https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/14-819x1024.webp" 
                alt="Mockup do Guia de Saladas" 
                className="w-full h-auto rounded-2xl border-4 border-white/20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
