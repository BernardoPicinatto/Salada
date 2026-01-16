
import React from 'react';

const Features: React.FC = () => {
  const features = [
    { icon: "😊", text: "Funciona com qualquer pote" },
    { icon: "➕", text: "60 saladas deliciosas" },
    { icon: "🔍", text: "Molhos irresistíveis" },
    { icon: "😆", text: "O segredo das camadas" },
    { icon: "➕", text: "Conservação de 7 dias" },
    { icon: "🕒", text: "Prontas em 30 minutos" },
    { icon: "📋", text: "Passo a passo de preparo" },
  ];

  return (
    <section className="bg-[#fdf7e8] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-black text-center text-[#333] mb-12 tracking-tight">
          O QUE VOCÊ <br /> <span className="text-[#556b2f]">VAI ENCONTRAR:</span>
        </h2>
        
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {features.map((item, idx) => (
            <li key={idx} className="flex items-center gap-4 text-lg font-bold text-gray-700">
              <span className="bg-[#a6b38d] w-10 h-10 flex items-center justify-center rounded-lg text-xl shadow-sm border border-black/5 shrink-0">
                {item.icon}
              </span>
              {item.text}
            </li>
          ))}
        </ul>

        <div className="rounded-xl overflow-hidden shadow-xl mb-4 relative border-2 border-white">
          <img 
            src="https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/2.webp" 
            alt="Saladas na Geladeira" 
            className="w-full object-cover max-h-[600px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
