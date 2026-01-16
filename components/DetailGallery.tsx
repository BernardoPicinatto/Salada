
import React from 'react';

const DetailGallery: React.FC = () => {
  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#fdf7e8] py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-black uppercase text-[#333] leading-tight">
              FRESCOR NO <span className="text-[#556b2f]">PRATO</span> <br /> + MOLHOS IRRESISTÍVEIS
            </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <div className="rounded-xl overflow-hidden shadow-md border border-white">
            <img src="https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/3.webp" alt="Molho 1" className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-1 gap-4">
            <div className="rounded-xl overflow-hidden shadow-md border border-white">
              <img src="https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/1.webp" alt="Molho 2" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-xl overflow-hidden shadow-md border border-white">
              <img src="https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/4.webp" alt="Molho 3" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button 
            onClick={scrollToPricing}
            className="bg-[#556b2f] text-white text-xl md:text-2xl font-black py-5 px-10 rounded-xl shadow-xl hover:bg-[#3d4d22] transition-all hover:scale-105 active:scale-95 uppercase tracking-wide w-full max-w-sm text-center block"
          >
            QUERO AS RECEITAS AGORA!
          </button>
        </div>
      </div>
    </section>
  );
};

export default DetailGallery;
