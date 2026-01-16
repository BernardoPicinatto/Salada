
import React from 'react';
import { BonusCardProps } from '../types';

const BonusCard: React.FC<BonusCardProps> = ({ id, image, title, recipesCount, oldPrice }) => (
  <div className="bg-[#a6b38d] rounded-xl overflow-hidden shadow-lg border border-white/40 flex flex-col items-center text-center">
    <div className="w-full aspect-square shadow-md border-b border-white/50">
      <img src={image} alt={title} className="w-full h-full object-cover" />
    </div>
    <div className="p-6">
      <h3 className="text-lg font-black text-[#333] uppercase mb-1">BÔNUS {id}:</h3>
      <p className="text-lg font-black text-[#556b2f] uppercase mb-3 leading-tight">
        {title} <br /> {recipesCount}
      </p>
      <p className="text-gray-700 font-bold uppercase text-xs">
        <span className="line-through">{oldPrice}</span> HOJE É GRÁTIS!
      </p>
    </div>
  </div>
);

const Bonuses: React.FC = () => {
  const bonuses: BonusCardProps[] = [
    { 
      id: 1, 
      image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/15.webp", 
      title: "SMOOTHIES DETOX", 
      recipesCount: "20 RECEITAS", 
      oldPrice: "R$29,90" 
    },
    { 
      id: 2, 
      image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/5.webp", 
      title: "SHOTS MATINAIS", 
      recipesCount: "5 RECEITAS", 
      oldPrice: "R$29,90" 
    },
    { 
      id: 3, 
      image: "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/8.webp", 
      title: "ÁGUAS SABORIZADAS", 
      recipesCount: "15 RECEITAS", 
      oldPrice: "R$29,90" 
    },
  ];

  return (
    <section className="bg-[#fdf7e8] py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-black text-center text-[#333] mb-12 uppercase">
          RECEBA AINDA <br /> <span className="text-[#556b2f]">+ 3 BÔNUS EXCLUSIVOS:</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bonuses.map((bonus) => (
            <BonusCard key={bonus.id} {...bonus} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bonuses;
