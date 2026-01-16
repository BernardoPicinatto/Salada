import React from 'react';

const Pricing: React.FC = () => {
  const handleCheckout = (e: React.MouseEvent) => {
    e.preventDefault();
    const checkoutUrl = "https://pay.lowify.com.br/checkout?product_id=uZ6yGv";
    
    // Captura os parâmetros da URL atual (UTMs, src, etc)
    const currentQuery = window.location.search;
    
    let finalUrl = checkoutUrl;
    if (currentQuery) {
      // Se a URL do checkout já tem um ?, adicionamos os parâmetros com &, senão com ?
      const separator = checkoutUrl.includes('?') ? '&' : '?';
      // Removemos o primeiro '?' da query atual para anexar
      finalUrl += separator + currentQuery.substring(1);
    }
    
    window.location.href = finalUrl;
  };

  return (
    <section id="pricing" className="bg-[#a6b38d] py-8 md:py-16 px-4">
      <div className="max-w-md mx-auto bg-[#fdf7e8] rounded-[2.5rem] p-6 md:p-12 shadow-2xl border border-white text-center flex flex-col items-center">
        <h2 className="text-2xl md:text-3xl font-black text-[#556b2f] uppercase leading-tight mb-4 tracking-tighter">
          SALADAS NO POTE + <br /> MOLHOS IRRESISTÍVEIS
        </h2>
        
        <div className="mb-5 flex justify-center">
          <img 
            src="https://saladas-saudaveis.pages.dev/wp-content/uploads/2025/11/16.webp" 
            alt="Mockup Saladas no Pote" 
            className="w-full max-w-[200px] md:max-w-md drop-shadow-2xl" 
          />
        </div>

        <ul className="text-sm md:text-xl font-black text-[#2d3748] space-y-2 md:space-y-4 mb-6 uppercase tracking-tight text-left w-full">
          <li className="flex items-center gap-2"><span>✓</span> 60 RECEITAS DE SALADAS</li>
          <li className="flex items-center gap-2"><span>✓</span> MOLHOS ESPECIAIS</li>
          <li className="flex items-center gap-2"><span>✓</span> 20 SMOOTHIES DETOX</li>
          <li className="flex items-center gap-2"><span>✓</span> 5 SHOTS MATINAIS</li>
          <li className="flex items-center gap-2"><span>✓</span> 15 ÁGUAS SABORIZADAS</li>
        </ul>

        <div className="mb-5">
          <p className="text-xs md:text-base text-gray-500 font-bold uppercase tracking-tighter mb-1">
            DE <span className="line-through text-red-500 font-black">R$129,00</span> POR APENAS:
          </p>
          <div className="flex flex-col items-center justify-center my-2 md:my-4">
            <span className="text-6xl md:text-8xl font-black text-[#556b2f] leading-none tracking-tighter">
              R$14,90
            </span>
          </div>
          <p className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">
            PAGAMENTO ÚNICO • ACESSO IMEDIATO
          </p>
        </div>

        <button 
          onClick={handleCheckout}
          className="w-full bg-[#41a82a] hover:bg-[#358c22] text-white text-xl md:text-2xl font-black py-5 md:py-6 rounded-2xl shadow-[0_15px_35px_-5px_rgba(65,168,42,0.6)] transition-all hover:scale-[1.05] active:scale-95 uppercase tracking-widest mb-4 block text-center animate-pulse"
        >
          COMPRAR AGORA!
        </button>

        <p className="text-red-600 font-black text-[11px] md:text-sm uppercase tracking-tight">
           ** OFERTA POR TEMPO LIMITADO **
        </p>
      </div>
    </section>
  );
};

export default Pricing;