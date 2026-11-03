import { useState } from "react";

const fmt = (value: number): string =>
  value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function RoiCalculator() {
  const [orders, setOrders] = useState<number>(500);
  const [ticket, setTicket] = useState<number>(55);

  const monthlyRevenue = orders * ticket;
  const ifoodFee = monthlyRevenue * 0.27;
  const annualSaving = ifoodFee * 12;

  return (
    <section className="bg-[#FBFBFD] py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#111113]">
            Quanto você está perdendo agora?
          </h2>
          <p className="mt-3 text-slate-500 text-lg">
            Ajuste os valores abaixo e veja o impacto das taxas no seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Inputs */}
          <div className="space-y-10">
            {/* Slider A — Orders */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label
                  htmlFor="slider-orders"
                  className="text-sm font-semibold text-[#111113] uppercase tracking-wider"
                >
                  Pedidos/mês via delivery
                </label>
                <span className="text-2xl font-black text-[#111113] tabular-nums">
                  {orders.toLocaleString("pt-BR")}
                </span>
              </div>
              <input
                id="slider-orders"
                type="range"
                min={100}
                max={2000}
                step={10}
                value={orders}
                onChange={(e) => setOrders(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-200 accent-emerald-600"
              />
              <div className="flex justify-between mt-1 text-xs text-slate-400">
                <span>100</span>
                <span>2.000</span>
              </div>
            </div>

            {/* Slider B — Ticket */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label
                  htmlFor="slider-ticket"
                  className="text-sm font-semibold text-[#111113] uppercase tracking-wider"
                >
                  Ticket médio (R$)
                </label>
                <span className="text-2xl font-black text-[#111113] tabular-nums">
                  R$ {fmt(ticket)}
                </span>
              </div>
              <input
                id="slider-ticket"
                type="range"
                min={20}
                max={150}
                step={1}
                value={ticket}
                onChange={(e) => setTicket(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-200 accent-emerald-600"
              />
              <div className="flex justify-between mt-1 text-xs text-slate-400">
                <span>R$ 20</span>
                <span>R$ 150</span>
              </div>
            </div>
          </div>

          {/* Results panel */}
          <div className="space-y-4">
            {/* iFood fee — destructive */}
            <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-red-400 mb-1">
                Com iFood / Rappi (27% de taxa)
              </p>
              <p className="text-sm text-red-700 mb-2">Você perde por mês com taxas</p>
              <p className="text-4xl font-black text-red-600 tabular-nums">
                R$ {fmt(ifoodFee)}
              </p>
            </div>

            {/* Cardapify — zero */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-1">
                Com Cardapify
              </p>
              <p className="text-sm text-emerald-800 mb-2">Taxa de comissão</p>
              <p className="text-4xl font-black text-emerald-700">R$ 0,00</p>
            </div>

            {/* Annual saving callout */}
            <div className="rounded-2xl bg-[#111113] px-6 py-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Economia anual
              </p>
              <p className="text-4xl font-black text-white tabular-nums">
                R$ {fmt(annualSaving)}
              </p>
              <p className="text-slate-400 text-sm mt-1">
                voltando direto para o seu caixa todo ano.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
