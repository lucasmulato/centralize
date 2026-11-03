interface ValueCard {
  stat: string;
  subtitle: string;
  body: string;
}

const cards: ValueCard[] = [
  {
    stat: "60%",
    subtitle: "Clientes somem sem pós-venda",
    body: "Mais da metade dos clientes de pequenas empresas nunca mais voltam por simples falta de lembrete ativo. O CENTRALIZE identifica quem sumiu após 30 dias.",
  },
  {
    stat: "R$ 0",
    subtitle: "Custo com APIs de IA",
    body: "Arquitetura determinística (CRON jobs, triggers SQL e Webhooks rápidos). Sem surpresas na fatura no fim do mês — apenas R$ 89 fixos no plano essencial.",
  },
  {
    stat: "1-Clique",
    subtitle: "Ação direta no WhatsApp",
    body: "Sem painéis poluídos ou excesso de configurações. Toque no botão e a mensagem de reativação personalizada já abre pronta no WhatsApp do cliente.",
  },
];

export function ValueProps() {
  return (
    <section className="bg-[#FBFBFD] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.stat}
              className="border border-slate-200 rounded-2xl bg-white px-7 py-9 flex flex-col gap-3 shadow-xs"
            >
              {/* Big stat */}
              <p className="text-5xl md:text-6xl font-black tracking-tighter text-[#111113] leading-none">
                {card.stat}
              </p>

              {/* Subtitle */}
              <p className="text-base font-bold text-[#0F5132]">{card.subtitle}</p>

              {/* Body */}
              <p className="text-sm text-slate-600 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
