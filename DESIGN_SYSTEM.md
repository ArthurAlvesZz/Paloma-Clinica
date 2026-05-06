# Direção Visual - Dra. Mariana Mattos (Clínica Boutique)

**Conceito:** "Harmonização facial começa muito antes da agulha."
**Vibe:** Clínica boutique, alto padrão, feminino sofisticado, científico mas humano, minimalista com impacto.

---

## 1. Paleta de Cores
A paleta baseia-se em tons terrosos e quentes (família `stone` do Tailwind), fugindo do branco/azul hospitalar tradicional, criando uma atmosfera de spa luxuoso e acolhimento.

*   **Fundos Principais:** `bg-stone-50` (off-white quente), `bg-stone-100` (cinza-areia muito claro).
*   **Fundos de Contraste (Sessões Escuras):** `bg-stone-900`, `bg-stone-950` (quase preto, sofisticado).
*   **Texto Principal:** `text-stone-900` (títulos), `text-stone-600` (parágrafos).
*   **Acentos/Detalhes:** `border-stone-200` (linhas finas neutras).

## 2. Tipografia
Contraste entre o clássico/editorial e o moderno/científico.

*   **Títulos (Serifa):** *Playfair Display* (`font-serif`). Transmite elegância, tradição, feminilidade, aspecto premium de revista. Usar com `tracking-tight` em tamanhos grandes.
*   **Corpo de Texto (Sem Serifa):** *Inter* (`font-sans`). Focado em legibilidade, transmite segurança, clareza técnica. Usar com `font-light` ou `font-normal`.
*   **Microcopy / Labels:** *Inter* (`text-xs uppercase tracking-widest`). Para sub-títulos pequenos, categorias e botões. Traz um toque arquitetônico e organizado.

## 3. Grid
*   **Máximo:** `max-w-7xl mx-auto px-6`.
*   **Colunas:** Sistema de 12 colunas tradicional do CSS/Tailwind (`grid-cols-1 md:grid-cols-12`).
*   **Assimetria:** Nas seções (ex: 5 colunas para texto, 7 para imagem), fugindo do padrão 50/50 exato para dar um ar editorial e dinâmico.

## 4. Espaçamentos (Whitespace)
Respirar é luxo. Sites de alto padrão não amontoam elementos.
*   **Sessões:** `py-24 md:py-32` (96px a 128px de respiro vertical).
*   **Gap (Entre colunas):** `gap-12 lg:gap-16`.

## 5. Estilo dos Botões
Botões de luxo são minimalistas.
*   **Primário:** Fundo sólido `bg-stone-900`, texto `text-stone-50`, `rounded-none` ou `rounded-sm` (bordas quase retas). Letras em `uppercase text-xs tracking-widest font-medium`.
*   **Secundário (Ghost/Outline):** Fundo transparente, borda fina `border border-stone-300`, texto escuro.
*   **Hover:** Suaves, sem pulos. Ex: `hover:bg-stone-800` ou leve movimento de seta (`group-hover:translate-x-1`).

## 6. Estilo dos Cards
Sem sombras pesadas (`shadow-lg`).
*   **Visual:** Fundo liso (`bg-stone-50` ou `bg-white`), bordas finas de 1px (`border-stone-200`).
*   **Geometria:** Retos (`rounded-none` ou `rounded-sm`).
*   **Interação:** Em vez de pular na tela, o card revela um brilho sutil ou mudança de cor no texto (`group-hover:text-stone-600`).

## 7. Estilo das Fotos
A fotografia é responsável por 70% da percepção de valor.
*   **Filtros Color Grading:** Priorizar tons quentes, levemente dessaturados. Se a foto for muito colorida, aplicar um leve overlay (`bg-stone-900/10 mix-blend-overlay`).
*   **Grayscale de Luxo:** Fotos P&B em `grayscale contrast-125` dão um ar de alto padrão instantâneo (estilo Chanel ou Vogue).
*   **Formatos:** Misturar preenchimentos inteiros (`fill` com object-cover) e cortes orgânicos sutis (ex: `rounded-t-full` para criar arcos arquitetônicos).

## 8. Estilo dos Vídeos
*   Sempre em autoplay na capa (sem som), loops lentos (ex: textura de pele, mulher sorrindo sutilmente, manuseio cuidadoso de instrumental).
*   Para depoimentos: Fundo escuro ou neutro, iluminação dramática "Rembrandt", áudio tratado em estúdio. Nenhuma "selfie tremida".

## 9. Animações (motion/react)
*   **Fade Up (FadeIn):** Elementos entram deslizando suavemente de baixo para cima (`y: 20` para `0`, `opacity: 0` para `1`, `duration: 0.8s`).
*   **Curva de Aceleração (Ease):** Usar `[0.16, 1, 0.3, 1]` (custom bezier) para fazer a animação desacelerar de forma natural, imitando a gravidade.
*   **Stagger:** Listas (ex: tratamentos, jornada) entram em "cascata" (delay incrementado).
*   **Parallax Sutil:** A imagem hero deslizando mais devagar que o scroll (`y: 0%` to `40%`).

## 10. Microinterações
*   **Acordeões (FAQ):** Abertura revela o texto gradualmente e não de solavanco (`AnimatePresence` + animação de `height`).
*   **Setas:** Ícones de setas (`ChevronRight`) deslizam sutilmente para a direita nos links.
*   **Bordas:** Em hover, linhas inferiores e laterais mudam lentamente de cinza-claro para quase preto (ex: `border-l-2 border-stone-200 hover:border-stone-900 transition-colors duration-500`).

## 11. Design Mobile
Mobile-first na legibilidade, mas desktop-class no luxo.
*   **Tipografia:** Letras grandes no Hero para impactar (Títulos em `text-5xl` no mobile e `7xl` no desktop).
*   **Menu:** Fullscreen com fundo translúcido (backdrop-blur) em vez de uma caixinha feia.
*   **Toque:** Botões largos ocupando 100% da largura, facilitando o `tap`.

## 12. Layout da Home (Arquitetura Atual)
1. **Hero:** Imagem impactante, frase de efeito, CTA forte.
2. **Objeção:** Abordar diretamente o "medo do exagero".
3. **Pilar Técnico:** Método explicado com ícones refinados.
4. **Sintomas (Diagnóstico indireto):** "O que te trouxe aqui", focado no sentimento da paciente.
5. **Portfólio de Serviços:** Serviços em lista clean, sem parecer "cardápio de restaurante".
6. **Autoridade:** Foto da Dra, currículo e filosofia.
7. **Social Proof (Conceito):** Citação impactante sobre resultados secretos.
8. **Jornada:** Gráfico sequencial ou steps decorados.
9. **Quiz:** Gamificação clínica suave para gerar curiosidade.
10. **FAQ:** Acordeões minimalistas.
11. **Fechamento:** CTA arrebatadora sobre o fundo escuro.

## 13. Layout das Páginas Internas (Tratamentos específicos)
*   **Hero Menor:** Focado no tratamento (ex: 50vh, apenas título da técnica e subtítulo).
*   **Antes e Depois:** Se aplicável pelo CRO, usar sliders "Drag to Compare" ou imagens muito sensíveis ao contexto, com desfoque nos olhos se não autorizado. Em odontologia, resultados e moldes em macro-fotografia clínica bem iluminada.
*   **Indicações:** Bullet points elegantes sobre quem se beneficia do tratamento.
*   **Duração e Retorno:** Bloco de fatos (Tempo, Durabilidade, Recuperação).

## 14. Componentes Reutilizáveis (Implementação Técnica)
*   `<FadeIn />`: Wrapper do Framer Motion padronizando entradas (já implementado em `page.tsx`).
*   `<AccordionItem />`: Controlado por estados locais com `AnimatePresence`.
*   **Tipografia Variáveis:** Configurada em `layout.tsx` (`inter.variable` e `playfair.variable`) para ser consumível pelo Tailwind (`font-sans`, `font-serif`).
