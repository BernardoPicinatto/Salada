
import React from 'react';

const Bio: React.FC = () => {
  return (
    <section className="bg-[#fdf7e8] py-20 px-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Foto da Aurora com borda e sombra suave */}
        <div className="w-full max-w-[320px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white shrink-0 rotate-1">
          <img 
            src="https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/12.webp" 
            alt="Aurora Prado" 
            className="w-full aspect-[3/4] object-cover" 
          />
        </div>

        <div className="text-center md:text-left">
          <p className="text-sm font-bold text-[#556b2f] mb-1 uppercase tracking-[0.2em]">
            CONHEÇA A CRIADORA
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-[#2d3748] mb-8 uppercase tracking-tighter leading-none">
            AURORA <span className="text-[#556b2f]">PRADO</span>
          </h2>
          <div className="space-y-6">
            <p className="text-lg md:text-xl font-medium text-gray-700 leading-relaxed italic">
              "Minhas receitas de Saladas no Pote e Molhos Irresistíveis sempre foram o segredo da minha rotina saudável."
            </p>
            <p className="text-lg md:text-xl font-medium text-gray-800 leading-relaxed">
              Sou apaixonada por nutrição prática. Resolvi reunir as <b>60 melhores receitas</b> que desenvolvi ao longo de anos em um único guia completo, para que você também possa ter saúde sem perder tempo na cozinha.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bio;
