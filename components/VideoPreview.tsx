import React from 'react';

const VideoPreview: React.FC = () => {
  return (
    <section className="bg-[#a6b38d] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-black text-[#333] mb-10 uppercase tracking-tight">
          ASSISTA A PRÉVIA <br /> <span className="text-[#556b2f]">DA AULA 1:</span>
        </h2>
        
        {/* Container responsivo para o player Wistia. Usando aspect-square pois as dimensões fornecidas foram 1230x1230 */}
        <div className="relative mx-auto w-full max-w-[600px] aspect-square rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)] border-[8px] md:border-[12px] border-white/20 bg-black">
          <iframe 
            src="https://fast.wistia.net/embed/iframe/ta8bdm07s3?web_component=true&seo=true&videoFoam=false" 
            title="Tutorial das Camadas - Aurora Prado Nutri (1080p, h264, youtube) Video" 
            allow="autoplay; fullscreen" 
            allowTransparency={true} 
            frameBorder="0" 
            scrolling="no" 
            className="wistia_embed absolute inset-0 w-full h-full" 
            name="wistia_embed"
          ></iframe>
        </div>
        
        <p className="mt-8 text-sm md:text-base font-bold text-gray-700 uppercase tracking-widest opacity-80">
          Aprenda a técnica profissional de montagem
        </p>
      </div>
    </section>
  );
};

export default VideoPreview;