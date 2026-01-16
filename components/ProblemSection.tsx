
import React from 'react';

const ProblemSection: React.FC = () => {
  const problems = [
    "Promete comer melhor, mas acaba pedindo delivery no meio da semana",
    "Gasta muito com delivery e se sente culpada depois de comer",
    "Compra comida saudável, mas ela estraga na geladeira",
    "Quer emagrecer sem dieta maluca, mas não consegue manter",
    "Vive sem tempo e acaba comendo qualquer coisa"
  ];

  return (
    <section className="bg-[#fdf7e8] py-16 px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center text-[#2d3748] mb-12 uppercase leading-tight tracking-tight">
          ISSO ACONTECE <span className="text-[#556b2f]">COM <br className="md:hidden" /> VOCÊ?</span>
        </h2>
        
        {/* Container com borda pontilhada vermelha */}
        <div className="border-2 border-dashed border-red-500 rounded-2xl p-6 md:p-10 bg-white/40 mb-10">
          <ul className="space-y-8">
            {problems.map((text, idx) => (
              <li key={idx} className="flex items-start gap-4 text-lg md:text-xl font-bold text-[#1a202c] leading-tight">
                {/* Ícone: X vermelho em fundo rosa claro */}
                <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center bg-[#fff5f5] border border-[#fed7d7] rounded-xl shrink-0 mt-1">
                  <span className="text-[#f56565] text-sm md:text-base font-bold">✕</span>
                </div>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Texto de Fechamento da Seção */}
        <div className="text-center">
          <p className="text-xl md:text-2xl font-black text-[#556b2f] leading-tight max-w-lg mx-auto uppercase tracking-tighter">
            Se você vive presa nesse ciclo, <br />
            <span className="text-[#2d3748]">esse método foi criado exatamente pra você.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
