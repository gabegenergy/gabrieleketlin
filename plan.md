# Plano — Gabriel & Ketlin — Nosso Sim

## Abordagem
Construir uma experiência de convite mobile-first em React/Vite, com rolagem narrativa por cenas, estética de miniatura 3D romântica e a imagem fornecida como elemento hero e âncora de continuidade visual. A primeira versão é funcional no front-end, com contagem regressiva em tempo real, mapa, RSVP familiar em modo de demonstração e estrutura preparada para banco/autenticação do painel.

## Design
- **Movimentos considerados:** editorial romântico de miniatura 3D; jardim de inverno cinematográfico; convite clássico de papel texturizado.
- **Escolha:** jardim de inverno cinematográfico.
- **Princípios:** personagens sempre como foco; contraste entre planos de papel marfim e imagens quentes; microinterações discretas; mobile como composição principal.
- **Paleta:** marfim e champagne formam o papel do convite; verde musgo e dourado suave trazem natureza e celebração; carvão dá legibilidade e sofisticação.
- **Layout:** narrativa vertical com blocos assimétricos, cartões que parecem pequenos cenários e imagem hero recortada em moldura de papel.
- **Assinaturas:** monograma botânico “G & K”; molduras douradas finas; mini-cenas com folhas e pontos de luz.
- **Interação:** tocar/rolar revela o próximo capítulo; CTA de RSVP abre um formulário simples; o mapa abre uma nova aba.
- **Animação:** entrada suave por fade/translate, flutuação mínima de folhas e pulse na contagem; sem parallax pesado.
- **Tipografia:** Cormorant Garamond para títulos; DM Sans para interface e textos.
- **Essência:** um pequeno universo criado para celebrar o começo da vida a dois — delicado, acolhedor, memorável.
- **Tom:** íntimo, sereno e celebratório.

## Estrutura técnica
- `client/src/pages/Home.tsx`: composição das cenas, contagem, RSVP e navegação.
- `client/src/index.css`: tokens visuais, responsividade e animações.
- `public/assets/noivos.png`: imagem fornecida pelo cliente.
- `public/manus-routes.json`: manifesto da rota pública.
- `drizzle/schema.ts` e `server/routers.ts`: pontos de extensão para famílias, confirmações e painel autenticado.
