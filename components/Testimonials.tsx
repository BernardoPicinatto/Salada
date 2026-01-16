
import React, { useRef, useState } from 'react';

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const socialProofs = [
    "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/zeoob.com_1drwoio7vc_photo.webp",
    "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/zeoob.com_2rq9lp05ct_photo.webp",
    "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/1-1.webp",
    "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/2-1.webp",
    "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/3-1.webp",
    "https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/zeoob.com_1sc590jknq_photo.webp"
  ];

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const itemWidth = scrollRef.current.offsetWidth;
      const index = Math.round(scrollLeft / itemWidth);
      setActiveIndex(index);
    }
  };

  const scrollTo = (index: number) => {
    if (scrollRef.current) {
      const itemWidth = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: itemWidth * index,
        behavior: 'smooth'
      });
    }
  };

  const scrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#a6b38d] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-black text-[#333] mb-2 uppercase tracking-tight">
          VEJA OS RESULTADOS
        </h2>
        <p className="text-lg font-medium text-gray-800 mb-10 uppercase tracking-tight">
          DE QUEM JÁ ESTÁ TRANSFORMANDO A SAÚDE:
        </p>
        
        <div className="relative group">
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4 pb-8"
          >
            {socialProofs.map((img, idx) => (
              <div 
                key={idx} 
                className="min-w-full md:min-w-[45%] lg:min-w-[32%] snap-center rounded-2xl overflow-hidden shadow-2xl border-4 border-white flex-shrink-0 bg-white"
              >
                <img 
                  src={img} 
                  alt={`Resultado ${idx + 1}`} 
                  className="w-full h-full object-cover aspect-[3/4]" 
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3 mt-4">
            {socialProofs.map((_, idx) => (
              <div
                key={idx}
                onClick={() => scrollTo(idx)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
                  activeIndex === idx ? 'bg-[#3d4d22] w-8' : 'bg-white/40 hover:bg-white/60'
                }`}
                role="button"
                aria-label={`Ver depoimento ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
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

export default Testimonials;
