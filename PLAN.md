# CENTRALIZE — plano atual

Este documento registra o direcionamento vigente da landing comercial. Versões antigas descreviam um "hub ERP / co-gerente" com módulos, tabelas de planos e preços que não representam o produto vendido hoje.

## 1. Produto e posicionamento

O CENTRALIZE é uma página simples e rápida que centraliza a presença digital de MEIs e pequenos negócios locais: catálogo/cardápio, links, contatos e perguntas em um só lugar, pronta para compartilhar no Instagram, no Google e no WhatsApp.

- **Não é** ERP, sistema multi-módulo nem plataforma com tabelas de planos confusas.
- **Foco:** clareza, velocidade, confiança e conversão em conversas diretas no WhatsApp.
- **Idioma:** todo o texto visível em PT-BR natural e persuasivo.

## 2. Entrada comercial

- **Implantação Express a partir de R$ 97** — callout único na seção de oferta, sem tiers.
- Apoio contínuo de captação e crescimento é combinado direto no WhatsApp, nunca em tabela de preços.
- CTAs canônicos (URLs exatas em `src/lib/content.ts`):
  - Hero: `Quero mais clientes no WhatsApp`.
  - Oferta: `Quero montar meu Centralize` — implantação expressa.
  - Oferta: `Pedir diagnóstico rápido`.
  - Botão flutuante e header: atalho permanente para o WhatsApp.

## 3. Estrutura da landing

1. Hero com headline de benefício e dois CTAs.
2. Barra de prova social.
3. Implantação Express: preço de entrada, três resultados e dois botões.
4. Como funciona: três passos.
5. CTA final.
6. Header/footer enxutos e botão flutuante de WhatsApp.

## 4. Stack e padrões

- Vite 8 + React 19 + TypeScript
- TanStack Router / TanStack Start
- Tailwind CSS 4
- Tokens e componentes `cfy-*` em `src/styles.css`
- conteúdo e links em `src/lib/content.ts`

## 5. Regras de manutenção

- Preferir os tokens `--cfy-*` e as classes `.cfy-*` existentes.
- Manter a página rápida e escaneável em 320px+.
- Qualquer CTA de WhatsApp deve abrir com `target="_blank" rel="noopener noreferrer"`.
- Validar com `npm run typecheck` e `npm run build` antes de publicar.
