export function PhoneMockup() {
  return (
    <div aria-hidden="true" className="flex justify-center items-center select-none">
      {/* Keyframe animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .phone-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>

      {/* Phone frame */}
      <div
        className="phone-float relative w-72 rounded-[2.2rem] border-4 border-[#111113] bg-white shadow-2xl overflow-hidden"
        style={{ minHeight: "530px" }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#111113] rounded-b-xl z-20" />

        {/* Screen content */}
        <div className="flex flex-col h-full pt-6 pb-2 bg-[#FBFBFD]">
          {/* Page header */}
          <div className="px-4 pt-4 pb-3 bg-white border-b border-slate-200">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Sua página
            </span>
            <span className="text-sm font-black text-[#111113]">Seu Negócio Aqui</span>
          </div>

          {/* Page sections */}
          <div className="flex-1 overflow-hidden px-3 py-3 space-y-2.5">
            <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F5132]">
                Cardápio / Catálogo
              </span>
              <p className="text-[11px] text-slate-600 mt-1">
                Preços, fotos e o que você vende — tudo em um lugar.
              </p>
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F5132]">
                Contato e redes
              </span>
              <p className="text-[11px] text-slate-600 mt-1">
                Instagram, Google, endereço e telefone sem espalhar links.
              </p>
            </div>

            <div className="bg-[#0F5132] rounded-xl p-3 text-white shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                Chamada direta
              </span>
              <p className="text-[12px] font-black mt-1">💬 Falar no WhatsApp</p>
            </div>

            <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Compartilhe em
              </span>
              <p className="text-[11px] text-slate-600 mt-1">Instagram · Google · WhatsApp</p>
            </div>
          </div>

          {/* Bottom status */}
          <div className="mx-3 mb-3 rounded-xl bg-[#111113] px-3 py-2 text-white shadow-md flex items-center justify-between">
            <span className="text-[10px] text-slate-300">Um link para tudo</span>
            <span className="text-[10px] font-bold text-emerald-400">Sem complicação</span>
          </div>
        </div>
      </div>
    </div>
  );
}
