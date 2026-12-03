export const WHATSAPP = "5511988869469";

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

// Conversion CTAs — exact pre-filled messages for the commercial landing page.
export const WA_HERO =
  "https://wa.me/5511988869469?text=Ol%C3%A1%20Lucas!%20Vi%20o%20Centralize%20e%20quero%20organizar%20minha%20presen%C3%A7a%20digital%20para%20receber%20mais%20clientes%20no%20WhatsApp.";

export const WA_OFERTA =
  "https://wa.me/5511988869469?text=Ol%C3%A1%20Lucas!%20Vi%20o%20Centralize%20e%20quero%20montar%20minha%20p%C3%A1gina%20com%20a%20implanta%C3%A7%C3%A3o%20expressa.";

export const WA_DIAGNOSTICO =
  "https://wa.me/5511988869469?text=Ol%C3%A1%20Lucas!%20Quero%20um%20diagn%C3%B3stico%20r%C3%A1pido%20de%20como%20melhorar%20minhas%20vendas%20e%20capta%C3%A7%C3%A3o%20de%20clientes%20no%20digital.";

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
    a: "A Implantação Express começa a partir de R$ 97. Se quiser, você combina um apoio contínuo para gerar e converter novos contatos direto no WhatsApp — sem tabelas confusas.",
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
