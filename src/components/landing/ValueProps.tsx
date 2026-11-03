interface ValueCard {
  stat: string;
  subtitle: string;
  body: string;
}

const cards: ValueCard[] = [
  {
    stat: "0%",
    subtitle: "Taxa Zero no Salão",
    body: "Seus clientes escaneiam o QR code na mesa e 100% do lucro fica com você. Sem comissões, sem intermediários.",
  },
  {
    stat: "27%",
    subtitle: "É o que você perde hoje",
    body: "Cada pedido via iFood ou Rappi custa até 27% do seu faturamento. Isso é o lucro que deveria ser seu.",
  },
  {
    stat: "3×",
    subtitle: "Mais Giro de Mesa",
    body: "Pedidos instantâneos via WhatsApp reduzem o tempo de atendimento e aumentam o faturamento por hora.",
  },
];

export function ValueProps() {
  return (
    <section className="bg-[#FBFBFD] py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.stat}
              className="border border-[#E5E5E5] rounded-2xl bg-[#FBFBFD] px-8 py-10 flex flex-col gap-3"
            >
              {/* Big stat */}
              <p className="text-6xl font-black tracking-tighter text-[#111113] leading-none">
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
