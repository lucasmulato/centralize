export function PhoneMockup() {
  return (
    <div aria-hidden="true" className="flex justify-center items-center select-none">
      {/* Keyframe animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .phone-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>

      {/* Phone frame */}
      <div
        className="phone-float relative w-64 rounded-[2rem] border-4 border-[#111113] bg-white shadow-2xl overflow-hidden"
        style={{ minHeight: "520px" }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#111113] rounded-b-xl z-10" />

        {/* Screen content */}
        <div className="flex flex-col h-full pt-6 pb-0 bg-gray-50">

          {/* Header */}
          <div className="px-4 pt-4 pb-3 bg-white border-b border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#111113]">🍕 La Bella Massa</span>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                <span className="text-emerald-500">●</span> Aberto
              </span>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 px-4 py-3 bg-white">
            <button className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-600 text-white shadow-sm">
              Pratos
            </button>
            <button className="text-[11px] font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-500">
              Bebidas
            </button>
          </div>

          {/* Menu items */}
          <div className="flex-1 overflow-hidden px-3 py-2 space-y-2">
            {[
              { name: "Pizza Margherita", price: "R$ 49,90" },
              { name: "Fettuccine Pesto", price: "R$ 42,00" },
              { name: "Tiramisu", price: "R$ 22,00" },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between bg-white rounded-xl px-3 py-2.5 shadow-sm border border-gray-100"
              >
                <div>
                  <p className="text-[11px] font-semibold text-[#111113] leading-tight">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{item.price}</p>
                </div>
                <button className="w-6 h-6 flex items-center justify-center rounded-full bg-emerald-600 text-white text-sm font-bold shadow-sm flex-shrink-0">
                  +
                </button>
              </div>
            ))}
          </div>

          {/* Floating bottom bar */}
          <div className="mx-3 mb-4 rounded-2xl bg-emerald-600 px-3 py-2.5 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-emerald-100 font-medium">
                🛒 1 item · R$ 49,90
              </span>
              <span className="text-[10px] font-bold text-white whitespace-nowrap">
                Pedir via WhatsApp
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
