
import React, { useState } from 'react';
import { FAQItem } from '../types';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    { question: "Como recebo minhas receitas?", answer: "Você receberá o acesso imediato em seu e-mail logo após a confirmação do pagamento." },
    { question: "O curso tem garantia?", answer: "Sim! Oferecemos 7 dias de garantia incondicional." },
    { question: "Preciso de potes especiais?", answer: "Não, você pode usar os potes que já tem em casa, de vidro ou plástico." },
    { question: "Quanto tempo dura a salada no pote na geladeira?", answer: "Seguindo a técnica das camadas, elas duram até 7 dias frescas." },
    { question: "Posso vender saladas no pote?", answer: "Com certeza! É um excelente negócio. No guia damos dicas sobre precificação." },
    { question: "As receitas são fáceis de fazer?", answer: "Muito simples! O passo a passo é prático e rápido." },
  ];

  return (
    <section className="bg-[#fdf7e8] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
            <div className="h-[1px] bg-[#556b2f]/30 flex-grow"></div>
            <h2 className="text-xl md:text-2xl font-bold text-[#333] uppercase text-center tracking-tighter shrink-0">
                DÚVIDAS FREQUENTES
            </h2>
            <div className="h-[1px] bg-[#556b2f]/30 flex-grow"></div>
        </div>
        
        <div className="space-y-1">
          {faqItems.map((item, idx) => (
            <div key={idx} className="border-b border-[#a6b38d]/40 overflow-hidden">
              <div
                role="button"
                className="w-full py-4 flex items-center justify-between text-left group cursor-pointer"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="text-md md:text-lg font-bold text-gray-700 leading-tight pr-4">
                  {item.question}
                </span>
                <span className={`transform transition-transform duration-300 text-lg text-[#556b2f] ${openIndex === idx ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </div>
              <div 
                className={`transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
              >
                <p className="text-gray-600 font-medium text-sm md:text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-20 text-center pb-20 md:pb-10">
         <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
            © 2024 Saladas da Nutri Aurora Prado. <br /> Todos os direitos reservados.
         </p>
      </div>
    </section>
  );
};

export default FAQ;
