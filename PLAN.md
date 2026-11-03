# 🗺️ Cardapify Project Master Plan

## 🎯 Missão, Visão e Valores ("Queremos o Melhores para o Restaurante")
- **Missão:** Devolver o controle do lucro, do tempo e do atendimento para o dono do restaurante, eliminando taxas abusivas e gargalos operacionais.
- **Visão:** Ser o sistema operacional unificado (Hub All-in-One) que conecta o salão físico (mesas/balcão) aos canais digitais de forma transparente e lucrativa.
- **Valores:**
  - **Parceria real:** O sucesso do restaurante vem em primeiro lugar (taxa zero no salão, margem protegida).
  - **Simplicidade radical:** Funciona em qualquer celular, sem baixar apps e sem complicação.
  - **Eficiência sem atrito:** Do QR code na mesa ao pedido direto no WhatsApp em segundos.

---

## 🚀 Fases de Execução & Desenvolvimento

### Fase 1: O Cavalo de Troia (MVP Atual - Foco em Conversão Local & WhatsApp)
- [ ] Refatorar a Landing Page com o novo posicionamento ("O Facilitador de Pedidos e Lucro do seu Restaurante").
- [ ] Ajustar o fluxo de checkout para dois caminhos claros:
  1. **Consumo no Salão (Mesa / Balcão):** Envio direto para o WhatsApp/Cozinha com número da mesa.
  2. **Delivery Próprio (Fora do Salão):** Opção de pedido direto via WhatsApp com economia de taxas em relação ao iFood/99.
- [ ] Criar o gerador automático de links de demonstração (Script de onboarding para lojistas).

### Fase 2: O Hub de Vantagens do Lojista (Expansão de Recursos)
- [ ] Sistema de Upsell automático na hora do pedido (sugestão de adicionais e bebidas).
- [ ] Módulo "Panfleto Digital / Cupom Sacola iFood" (Landing page de captura para migrar clientes das plataformas para o canal próprio).
- [ ] Painel administrativo simples para o lojista ligar/desligar itens e fechar o caixa do dia.

### Fase 3: A Visão All-In-One (Rumo ao Ecossistema Climara)
- [ ] Integração de relatórios de curva ABC de produtos.
- [ ] Automação de WhatsApp Cloud API para confirmações de pedidos.
- [ ] Preparação da arquitetura multi-tenant para suportar futuramente a infraestrutura física dos totens solares Climara nos estabelecimentos parceiros.

---

## 🛠️ Stack Tecnológica & Regras de IA (Antigravity Rules)
- **Frontend:** Next.js / React, Tailwind CSS, Componentes leves e responsivos para mobile.
- **Inference (Zero Cost):** Groq API (`llama-3.3-70b-versatile`) ou Ollama local (`qwen2.5-coder:7b`) para parsing de cardápios e automações.
- **Diretrizes para o Agente:**
  - Menos conversa, foco em diffs de código limpos.
  - Priorizar velocidade de carregamento mobile (< 1.5s).
  - Manter sempre o foco comercial: **"Colocar mais lucro no bolso do dono do restaurante"**.
