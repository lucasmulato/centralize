# 🎯 Master Plan: REPO TRANSFORMATION -> CENTRALIZE (O Co-Gerente PME)

Este documento serve como o blueprint oficial para o agente no repositório (Antigravity). Ele consolida a pivotagem estratégica, a nova arquitetura e os requisitos de desenvolvimento do **CENTRALIZE**.

---

## 1. Contexto & Nova Proposta de Valor
- **Nome Anterior:** Cardapify (Focado apenas em cardápios digitais para restaurantes).
- **Novo Nome & Posicionamento:** **CENTRALIZE** — O Hub de Operações, Vendas e Co-Gerente Digital para MEIs e Pequenas/Médias Empresas (PMEs) de todos os segmentos (Alimentação, Estética, Serviços, Oficinas).
- **Filosofia Core ("Anti-SaaS Slop"):** Zero atrito, visual minimalista Swiss/Nordic, mobile-first absoluto, sem excesso de configurações e sem telas poluídas. 
- **Estratégia de IA / Custos:** **"JARVIS Determinístico"** no plano essencial (R$ 89/mo) — opera 100% via CRON jobs, triggers SQL e webhooks com custo de API **ZERO**. IA Generativa reservada apenas como upsell no Plano Plus (R$ 149/mo) com limites controlados.

---

## 2. Arquitetura de Módulos (O Hub All-in-One)

O Centralize atua como um "maestro" que centraliza a operação do MEI através de 3 pilares principais no front-end:

### A. Calculadora de Vendas Perdidas (O Pitch Hook / Hero Section)
* Widget interativo no topo da Landing Page / Painel.
* Permite ao lojista inserir volume de clientes/mês e ticket médio para calcular a receita invisível deixada na mesa por falta de retenção.

### B. Feed de Ações Diárias (O "Co-Gerente")
* Uma linha do tempo estilo feed social minimalista que consolida notificações automáticas:
  1. **Alerta de Sumidos:** Clientes sem pedidos/compras há mais de 30 dias (Engine SQL).
  2. **Avisos Financeiros:** Confirmações de Pix recebidos (via Webhooks).
  3. **Agenda & Lembretes:** Integração com Google Calendar para avisar horários de atendimento.
  4. **Atalhos de 1 Clique:** Botões para disparar mensagens prontas no WhatsApp (`https://wa.me/`).

### C. Visualização Dupla (Feed Social vs. Kanban)
* Opção de alternar a visualização entre o **Feed de Tarefas/Alertas** e o **Kanban de Pedidos/Atendimentos** (Novos ➔ Em Andamento ➔ Concluídos).

---

## 3. Stack Tecnológica & Banco de Dados (Supabase / Next.js)

- **Framework:** Next.js (App Router) + Tailwind CSS (Deploy na Vercel).
- **Banco de Dados (PostgreSQL / Supabase):**
  - `stores`: Perfis das empresas (id, slug, name, whatsapp, plan).
  - `customers`: CRM automático gerado pelos pedidos/agendamentos (id, store_id, name, phone, last_order_at, total_orders).
  - `orders`: Transações de balcão/serviço (id, store_id, customer_id, items, total_amount, status).
  - `store_integrations`: Tokens OAuth e Webhooks para Google Calendar, Pix e WhatsApp.

---

## 4. Diretrizes de Execução para o Agente (Antigravity)

1. **Eficiência de Tokens:** Sem introduções longas ou explicações redundantes. Entregue código limpo, modular e diffs cirúrgicos.
2. **Padrão de Design (Swiss Minimalist):** 
   - Cores: Off-white (`#FBFBFD`), Deep Obsidian (`#111113`), Deep Emerald (`#0F5132`) para sinais de lucro/sucesso.
   - Tipografia limpa, bordas finas (`border-slate-200`), foco total em usabilidade mobile vertical (320px+).
3. **Foco no MVP:** Priorizar a implementação da Calculadora interativa no Hero e do componente de Feed de Ações no Dashboard do lojista.