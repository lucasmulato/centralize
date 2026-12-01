export type NavPath = "/" | "/cardapio" | "/como" | "/contato" | "/galeria";

export const WHATSAPP = "5511988869469";

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

// Conversion CTAs — exact pre-filled messages for the commercial landing page.
export const WA_HERO =
  "https://wa.me/5511988869469?text=Ol%C3%A1%20Lucas!%20Vi%20o%20Centralize%20e%20quero%20organizar%20minha%20presen%C3%A7a%20digital%20para%20receber%20mais%20clientes%20no%20WhatsApp.";

export const WA_OFERTA =
  "https://wa.me/5511988869469?text=Ol%C3%A1%20Lucas!%20Quero%20montar%20a%20p%C3%A1gina%20do%20meu%20neg%C3%B3cio%20no%20Centralize%20e%20come%C3%A7ar%20a%20receber%20mais%20clientes.";

export const WA_DIAGNOSTICO =
  "https://wa.me/5511988869469?text=Ol%C3%A1%20Lucas!%20Quero%20um%20diagn%C3%B3stico%20r%C3%A1pido%20de%20como%20melhorar%20minhas%20vendas%20e%20capta%C3%A7%C3%A3o%20de%20clientes%20no%20digital.";

export type Category = "comidas" | "bebidas" | "sobremesas";

export type Dish = {
  id: string;
  name: string;
  desc: string;
  reais: string;
  cents: string;
  image?: string;
};

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "comidas", label: "Comidas" },
  { id: "bebidas", label: "Bebidas" },
  { id: "sobremesas", label: "Sobremesas" },
];

export const MENU: Record<Category, Dish[]> = {
  comidas: [
    {
      id: "margherita",
      name: "Pizza Margherita",
      desc: "Tomate, muçarela e manjericão",
      reais: "49",
      cents: "90",
      image: "/img/slide-pizza.jpg",
    },
    {
      id: "pesto",
      name: "Fettuccine ao pesto",
      desc: "Massa fresca e molho da casa",
      reais: "42",
      cents: "00",
      image: "/img/dish-pesto.jpg",
    },
    {
      id: "lasanha",
      name: "Lasanha da casa",
      desc: "Molho bolonhesa e queijos",
      reais: "38",
      cents: "50",
      image: "/img/dish-lasagna.jpg",
    },
    {
      id: "caprese",
      name: "Salada caprese",
      desc: "Tomate, muçarela de búfala e azeite",
      reais: "29",
      cents: "00",
      image: "/img/dish-caprese.jpg",
    },
    {
      id: "picanha",
      name: "Picanha na brasa",
      desc: "Fatia grossa, sal grosso e farofa",
      reais: "62",
      cents: "00",
      image: "/img/slide-steak.jpg",
    },
    {
      id: "costela",
      name: "Costela defumada",
      desc: "Doze horas de fumaça e molho da casa",
      reais: "54",
      cents: "90",
      image: "/img/slide-brisket.jpg",
    },
  ],
  bebidas: [
    { id: "suco", name: "Suco de laranja", desc: "Natural, 400 ml", reais: "12", cents: "00" },
    { id: "limonada", name: "Limonada suíça", desc: "Com leite condensado", reais: "13", cents: "50" },
    { id: "refri", name: "Refrigerante lata", desc: "350 ml", reais: "7", cents: "00" },
    { id: "cerveja", name: "Cerveja long neck", desc: "Gelada", reais: "14", cents: "00" },
  ],
  sobremesas: [
    { id: "petit", name: "Petit gâteau", desc: "Com sorvete de creme", reais: "24", cents: "00" },
    { id: "tiramisu", name: "Tiramisù", desc: "Receita da casa", reais: "22", cents: "00" },
    { id: "pudim", name: "Pudim de leite", desc: "Com calda de caramelo", reais: "16", cents: "00" },
  ],
};

export function formatPrice(dish: Dish) {
  return `R$ ${dish.reais},${dish.cents}`;
}

export const SLIDES = [
  {
    src: "/img/slide-churrasco.jpg",
    alt: "Espetinhos de carne na brasa",
    title: "O parceiro que faltava para o seu restaurante lucrar mais",
    text: "Chega de perder até 27% em taxas para clientes que já são seus. Centralize o salão e o delivery próprio em um único facilitador inteligente.",
  },
  {
    src: "/img/slide-pizza.jpg",
    alt: "Pizza margherita saída do forno",
    title: "Taxa Zero no Salão: 100% do lucro é seu",
    text: "O cliente lê o QR code na mesa, monta o pedido e manda direto para a cozinha via WhatsApp. Sem comissões, sem maquininha presa.",
  },
  {
    src: "/img/slide-brisket.jpg",
    alt: "Costela defumada fatiada na tábua",
    title: "Atendimento sem filas e sem garçom sobrecarregado",
    text: "Mais agilidade nas mesas nos horários de pico. Seu cliente pede em segundos do próprio smartphone.",
  },
  {
    src: "/img/slide-steak.jpg",
    alt: "Bife grelhado com marcas da brasa",
    title: "Pizzaria, brasa, padaria ou o que você vende",
    text: "Eu monto o site com o nome, as cores e as seções do seu restaurante.",
  },
];

export const BENEFITS: {
  image: string;
  alt: string;
  title: string;
  text: string;
  href: NavPath;
}[] = [
  {
    image: "/img/scene-table.jpg",
    alt: "Mesa posta com QR Code Cardapify",
    title: "Taxa Zero no Salão",
    text: "100% do lucro da mesa é do seu restaurante. Nada de pagar comissão por cliente que já sentou no seu salão.",
    href: "/como",
  },
  {
    image: "/img/slide-pizza.jpg",
    alt: "Cliente pedindo pelo celular",
    title: "Atendimento Sem Fila",
    text: "QR code nas mesas para pedidos instantâneos no WhatsApp. Garçom focado em encantar, não em anotar comanda.",
    href: "/cardapio",
  },
  {
    image: "/img/slide-churrasco.jpg",
    alt: "Delivery próprio e fidelização",
    title: "Fidelização Real",
    text: "Traga seu cliente do iFood e marketplaces para o seu canal direto com vantagens exclusivas e margem protegida.",
    href: "/como",
  },
  {
    image: "/img/scene-bakery.jpg",
    alt: "Balcão de padaria com pães e café",
    title: "Para a equipe",
    text: "Menos cardápio para higienizar, menos pergunta repetida e o pedido chega organizado no WhatsApp.",
    href: "/contato",
  },
];

export const GALLERY = [
  {
    src: "/img/slide-pizza.jpg",
    alt: "Pizza da casa",
    title: "Cantina Bella Massa",
    sub: "Pizzaria e massas",
  },
  {
    src: "/img/slide-churrasco.jpg",
    alt: "Churrasco na brasa",
    title: "Brasa & Cia",
    sub: "Churrascaria",
  },
  {
    src: "/img/scene-bakery.jpg",
    alt: "Balcão de padaria",
    title: "Pão Quente",
    sub: "Padaria e café",
  },
  {
    src: "/img/dish-pesto.jpg",
    alt: "Fettuccine ao pesto",
    title: "Cantina Bella Massa",
    sub: "Massas da casa",
  },
  {
    src: "/img/slide-steak.jpg",
    alt: "Corte grelhado",
    title: "Brasa & Cia",
    sub: "Cortes na brasa",
  },
  {
    src: "/img/dish-caprese.jpg",
    alt: "Salada caprese",
    title: "Cantina Bella Massa",
    sub: "Entradas frias",
  },
  {
    src: "/img/slide-brisket.jpg",
    alt: "Carne defumada",
    title: "Brasa & Cia",
    sub: "Defumados",
  },
  {
    src: "/img/dish-lasagna.jpg",
    alt: "Lasanha",
    title: "Cantina Bella Massa",
    sub: "Fornos",
  },
  {
    src: "/img/scene-table.jpg",
    alt: "Mesa de restaurante",
    title: "Na mesa",
    sub: "O QR no lugar do papel",
  },
];

export const FAQS = [
  {
    q: "Preciso saber montar site?",
    a: "Não. Eu monto e publico a página por você. Você só precisa me enviar o que vende e como quer que o cliente fale com você.",
  },
  {
    q: "Funciona para qualquer tipo de negócio?",
    a: "Sim. A página serve para MEIs, comércios, salões, oficinas e serviços locais. O que muda é o conteúdo, não a simplicidade.",
  },
  {
    q: "O cliente precisa baixar algum app?",
    a: "Não. A página abre no navegador do celular pelo link que você compartilhar no Instagram, no Google ou no WhatsApp.",
  },
  {
    q: "Como eu recebo os pedidos e perguntas?",
    a: "Direto no seu WhatsApp. O cliente toca no botão e a conversa abre pronta, sem formulário longo e sem perder o contato.",
  },
  {
    q: "Tem mensalidade ou tabela de planos?",
    a: "Não há tabelas confusas. Você começa com a página pronta e, se quiser, combina um apoio contínuo para gerar e converter novos contatos.",
  },
];

export const STEPS = [
  {
    title: "Você me envia o que vende",
    text: "Pode ser foto, lista de preços ou uma mensagem no WhatsApp. Eu entendo o que seu negócio precisa.",
  },
  {
    title: "Eu monto e publico sua página",
    text: "Cardápio ou catálogo, contatos e botão de WhatsApp, prontos para compartilhar no celular.",
  },
  {
    title: "Você compartilha e vende",
    text: "Coloque o link no Instagram, no Google e no WhatsApp. Quem chegar, fala com você na hora.",
  },
];
