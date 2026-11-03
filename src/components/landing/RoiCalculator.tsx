import { useState } from "react";

const fmt = (value: number): string =>
  value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function RoiCalculator() {
  const [customers, setCustomers] = useState<number>(300);
  const [ticket, setTicket] = useState<number>(85);
  const [churnRate, setChurnRate] = useState<number>(50);

  // Core metrics
  const lostCustomers = Math.round(customers * (churnRate / 100));
  const lostMonthlyRevenue = lostCustomers * ticket;
  const recoveredCustomers = Math.round(lostCustomers * 0.20); // 20% conservative recovery via 1-click WhatsApp
  const recoveredMonthly = recoveredCustomers * ticket;
  const recoveredAnnual = recoveredMonthly * 12;

  return (
    <section className="bg-[#FBFBFD] py-16 px-4 border-y border-slate-200" id="calculadora">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-50 text-[#0F5132] border border-emerald-200">
            Calculadora de Vendas Perdidas
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#111113]">
            Quanto dinheiro seu negócio deixa na mesa todo mês?
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Ajuste os números da sua operação e veja o impacto financeiro de clientes que compram uma vez e nunca mais voltam.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Inputs Column */}
          <div className="space-y-7 bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-xs">
            {/* Slider 1: Customers */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="slider-customers"
                  className="text-xs sm:text-sm font-semibold text-[#111113] uppercase tracking-wider"
                >
                  Clientes / Atendimentos por mês
                </label>
                <span className="text-xl sm:text-2xl font-black text-[#111113] tabular-nums">
                  {customers.toLocaleString("pt-BR")}
                </span>
              </div>
              <input
                id="slider-customers"
                type="range"
                min={50}
                max={1500}
                step={10}
                value={customers}
                onChange={(e) => setCustomers(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-200 accent-[#0F5132]"
              />
              <div className="flex justify-between mt-1 text-[11px] text-slate-400">
                <span>50</span>
                <span>750</span>
                <span>1.500</span>
              </div>
            </div>

            {/* Slider 2: Ticket */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="slider-ticket"
                  className="text-xs sm:text-sm font-semibold text-[#111113] uppercase tracking-wider"
                >
                  Ticket Médio por Venda (R$)
                </label>
                <span className="text-xl sm:text-2xl font-black text-[#111113] tabular-nums">
                  R$ {fmt(ticket)}
                </span>
              </div>
              <input
                id="slider-ticket"
                type="range"
                min={20}
                max={400}
                step={5}
                value={ticket}
                onChange={(e) => setTicket(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-200 accent-[#0F5132]"
              />
              <div className="flex justify-between mt-1 text-[11px] text-slate-400">
                <span>R$ 20</span>
                <span>R$ 200</span>
                <span>R$ 400</span>
              </div>
            </div>

            {/* Slider 3: Churn Rate */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="slider-churn"
                  className="text-xs sm:text-sm font-semibold text-[#111113] uppercase tracking-wider"
                >
                  Taxa de clientes que não voltam em 30 dias
                </label>
                <span className="text-xl sm:text-2xl font-black text-rose-600 tabular-nums">
                  {churnRate}%
                </span>
              </div>
              <input
                id="slider-churn"
                type="range"
                min={20}
                max={80}
                step={5}
                value={churnRate}
                onChange={(e) => setChurnRate(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-200 accent-rose-600"
              />
              <div className="flex justify-between mt-1 text-[11px] text-slate-400">
                <span>20% (baixa)</span>
                <span>50% (média PME)</span>
                <span>80% (alta)</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Benchmark: PMEs brasileiras perdem 50-65% de recompra sem lembrete ativo.</span>
            </div>
          </div>

          {/* Results Column */}
          <div className="space-y-4">
            {/* Lost revenue panel */}
            <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 sm:p-6">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  Receita Invisível Perdida
                </span>
                <span className="text-xs font-medium text-rose-600 bg-rose-100 px-2 py-0.5 rounded-full">
                  {lostCustomers} clientes sumidos/mês
                </span>
              </div>
              <p className="text-sm text-slate-700 mt-1">Você deixa de faturar todo mês por falta de retenção:</p>
              <p className="text-3xl sm:text-4xl font-black text-rose-600 tabular-nums mt-2">
                - R$ {fmt(lostMonthlyRevenue)}
              </p>
            </div>

            {/* Centralize recovery panel */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F5132]">
                  Recuperação Determinística (CENTRALIZE)
                </span>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                  +{recoveredCustomers} clientes reativados/mês
                </span>
              </div>
              <p className="text-sm text-emerald-950 mt-1">
                Alertas automáticos de clientes inativos há mais de 30 dias com disparo em 1 clique no WhatsApp:
              </p>
              <p className="text-2xl sm:text-3xl font-black text-[#0F5132] tabular-nums mt-2">
                + R$ {fmt(recoveredMonthly)} <span className="text-base font-semibold text-emerald-800">/mês recuperados</span>
              </p>
            </div>

            {/* Annual impact callout */}
            <div className="rounded-2xl bg-[#111113] p-5 sm:p-6 text-white border border-slate-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Ganho Anual Direto no Caixa
                </span>
                <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2 py-0.5 rounded-full">
                  Plano R$ 89/mês
                </span>
              </div>
              <p className="text-3xl sm:text-4xl font-black text-emerald-400 tabular-nums mt-2">
                R$ {fmt(recoveredAnnual)}
              </p>
              <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Retorno direto sem contratar equipe extra e sem custos de tokens de IA. 100% determinístico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
