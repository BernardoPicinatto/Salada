
import React from 'react';
import { SaladCardProps } from '../types';

const SaladCard: React.FC<SaladCardProps> = ({ image, title, conservation, calories }) => (
  <div className="bg-[#fdf7e8] rounded-xl overflow-hidden shadow-md border border-gray-200 p-1 flex flex-col md:flex-row items-center gap-6 w-full text-center md:text-left">
    <div className="rounded-lg overflow-hidden shrink-0 w-full md:w-56">
      <img src={image} alt={title} className="w-full aspect-square object-cover" />
    </div>
    <div className="p-4 flex-grow">
      <h3 className="text-xl md:text-2xl font-black text-[#333] mb-3 uppercase leading-tight whitespace-pre-line">
        {title}
      </h3>
      <div className="text-gray-500 font-bold text-base space-y-1">
        <p>Conservação: {conservation}</p>
        <p>Calorias: {calories}</p>
      </div>
    </div>
  </div>
);

const Showcase: React.FC = () => {
  const salads: SaladCardProps[] = [
    { image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/6.webp", title: "SALADA REFRESCANTE\n+ MOLHO CÍTRICO", conservation: "7 dias", calories: "100 kcal" },
    { image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/7.webp", title: "SALADA CAPRESE", conservation: "7 dias", calories: "120 kcal" },
    { image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/9.webp", title: "SALADA CAESAR\n+ MOLHO ORIGINAL", conservation: "7 dias", calories: "115 kcal" },
    { image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/14.webp", title: "SALADA BIG MAC\n+ MOLHO ESPECIAL", conservation: "7 dias", calories: "180 kcal" },
    { image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/10.webp", title: "SALADA MEDITERRÂNEA\n+ MOLHO AGRIDOCE", conservation: "7 dias", calories: "120 kcal" },
    { image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/11.webp", title: "SALADA TOSCANA\n+ MOLHO SICILIANO", conservation: "7 dias", calories: "130 kcal" },
    { image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/10/Design-sem-nome-9-1.png", title: "SALADA RÚSTICA\n+ MOSTARDA E MEL", conservation: "7 dias", calories: "160 kcal" },
  ];

  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#a6b38d] py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-black text-center text-[#333] mb-12 uppercase">
          ALGUMAS SALADAS <br /> <span className="text-[#556b2f]">QUE IRÁ APRENDER:</span>
        </h2>
        
        <div className="flex flex-col gap-8 mb-12">
          {salads.map((salad, idx) => (
            <SaladCard key={idx} {...salad} />
          ))}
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

export default Showcase;
