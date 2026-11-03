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

          {/* Co-Gerente Header */}
          <div className="px-4 pt-4 pb-3 bg-white border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Co-Gerente PME
                </span>
                <span className="text-sm font-black text-[#111113]">CENTRALIZE Feed</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#0F5132] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> JARVIS Ativo
              </span>
            </div>
          </div>

          {/* Action Feed List */}
          <div className="flex-1 overflow-hidden px-3 py-3 space-y-2.5">
            {/* Action 1: Alerta de Sumidos */}
            <div className="bg-white rounded-xl p-3 border border-amber-200/80 shadow-xs">
              <div className="flex items-start justify-between gap-1">
                <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                  ⚠️ Alerta de Sumido
                </span>
                <span className="text-[9px] text-slate-400">há 38 dias sem vir</span>
              </div>
              <p className="text-[11px] font-bold text-[#111113] mt-1.5">
                Marcos Silva
              </p>
              <p className="text-[10px] text-slate-500">
                Ticket médio: R$ 120,00 · 4 visitas anteriores
              </p>
              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  className="text-[10px] font-bold bg-[#0F5132] text-white px-2.5 py-1 rounded-md shadow-xs hover:bg-emerald-800 transition"
                >
                  💬 Reativar no WhatsApp
                </button>
                <span className="text-[9px] text-emerald-700 font-medium">1 clique</span>
              </div>
            </div>

            {/* Action 2: Pix Confirmado */}
            <div className="bg-white rounded-xl p-3 border border-emerald-200 shadow-xs">
              <div className="flex items-start justify-between gap-1">
                <span className="text-[10px] font-bold text-[#0F5132] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  ✅ Pix Recebido
                </span>
                <span className="text-[9px] text-slate-400">14:22 · Webhook</span>
              </div>
              <p className="text-[12px] font-black text-[#111113] mt-1">
                R$ 185,00
              </p>
              <p className="text-[10px] text-slate-500">
                Beatriz Lima · Atendimento Balcão
              </p>
            </div>

            {/* Action 3: Google Calendar / Atendimento */}
            <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-xs">
              <div className="flex items-start justify-between gap-1">
                <span className="text-[10px] font-bold text-sky-800 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-200">
                  🗓️ Agenda Google
                </span>
                <span className="text-[9px] text-slate-400">Hoje às 16:30</span>
              </div>
              <p className="text-[11px] font-bold text-[#111113] mt-1">
                Lucas Mendes · Revisão / Manutenção
              </p>
              <p className="text-[10px] text-slate-500">
                Lembrete automático enviado no WhatsApp
              </p>
            </div>
          </div>

          {/* Floating bottom status */}
          <div className="mx-3 mb-3 rounded-xl bg-[#111113] px-3 py-2 text-white shadow-md flex items-center justify-between">
            <span className="text-[10px] text-slate-300">
              ⚡ 3 ações pendentes hoje
            </span>
            <span className="text-[10px] font-bold text-emerald-400">
              Zero atrito
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
