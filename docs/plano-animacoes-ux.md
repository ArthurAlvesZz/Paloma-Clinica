# Plano de Animações UX e UI Premium

## 1. Diagnóstico da Tela Atual

A primeira dobra (Hero e Navbar) possuía uma estética elegante, mas carecia do dinamismo esperado em experiências de luxo. 

**Análise dos pontos fracos:**
- **Hero:** Imagem estática sem profundidade (falta de tracking visual). A headline gigante surgia inteira, sem ritmo de leitura (stagger).
- **Navbar:** Fixa e contrastando com o fundo em todos os momentos, ocupando espaço útil de leitura quando o usuário rola a tela.
- **Tipografia:** Ausência de micro-delays evidenciando o texto dourado.
- **Contraste:** O overlay escuro no hero era "flat". Um gradiente complexo dá mais ar de cinema.
- **Hierarquia Visual:** O CTA competia levemente com o botão secundário. Faltava a sombra difusa (glow) no CTA principal indicando ser o caminho feliz.
- **Responsividade:** Telas mobile precisavam do `[100dvh]` no container do Hero para não sofrer resizes de barra de navegação no Safari. A navbar em mobile precisa se transformar em um overlay de tela inteira ("drawer" premium) em vez de um modesto dropdown.

---

## 2. Plano de Animações Premium ("Luxo Silencioso")

A lógica de animações baseia-se em *easing equations* customizados (`cubic-bezier(0.16, 1, 0.3, 1)`) que criam aceleração inicial rápida e uma chegada extremamente suave, remetendo a interfaces da Apple e marcas de alta moda.

**Dobra 1: Hero & Nav**
- **Imagem de fundo:** Zoom-out cinematográfico lento (scale `1.1` to `1.0` em 2s), adicionada de _Parallax_ (a imagem rola 50% mais devagar que a tela) e fade-out progressivo à medida que rola.
- **Navbar:** Deslizando de cima após o carregamento inicial. Subindo (`y: -150%`) quando scrolla para baixo (liberando a tela) e reaparecendo compacta/glassmorphism quando scrolla para cima.
- **Selo "Técnica":** Surge primeiro, com a linha separadora crescendo da esquerda para a direita (width 0 to 32px).
- **Headline em Camadas:** As três linhas do título surgem defasadas em 0.1s. A última (dourada itálica) tem uma rotação no eixo X (`rotateX: 20` to `0`), criando sensação de desdobramento.
- **CTAs:** Entram em `scale: 0.95` ao fim de todo o texto (delay de 0.9s), atraindo o olhar na hora da decisão.

**Próximas Seções (Regras Gerais do Site)**
- **Cards, Seções, Textos:** Tudo será envolvido no componente genérico `<FadeIn>` interligado ao `whileInView`, para serem ativados apenas na viewport (`margin: -50px`).
- **Páginas Escuras vs Claras:** O *wipe* entre seções escuras e claras usará `blur` ou bordas sobrepostas suavemente, nunca cortes abruptos secos.
- **FAQ e Quiz:** Accordion vai expandir influenciando a altura real (AnimatePresence), os botões da alternativa do Quiz ganham microinterações de avanço de ícones.

Toda tecnologia primária usa **Framer Motion + Tailwind CSS**. Efeito suave e processado na thread principal em harmonia com React.

---

## 3. Navbar Inteligente 

A barra de navegação principal tem três estados mutáveis durante a navegação.

**Lógica de Comportamento:**
1. `scrollY < 50`: Fundo com cor base translúcida (`ivory/80`), altura generosa (`h-20`), distância do topo maior (`top-4`).
2. `scrollY > 50` & Rolando pra BAIXO: Sai de tela (`y: -150`) escondendo-se com elegância.
3. `scrollY > 50` & Rolando pra CIMA: Reaparece presa `top-2`, altura super reduzida (`h-16`), usando `bg-white/70 backdrop-blur-xl` e shadow, assumindo total papel utilitário.
4. **Mobile Drawer**: Ao clicar no Menu `isOpen = true`, todo o scroll do body é travado e revelamos um overlay na tela inteira (`fixed inset-0 z-40 bg-stone-50/95 backdrop-blur-2xl`). As âncoras dentro dela possuem animações em loop `y: 20 -> 0`.

---

## 4. Responsividade Completa (Breakpoints)

- **Utrawide (1920px+):** Máscaras `max-w-7xl mx-auto` protegem o Hero de esticar além do legível. Fonte do título cap em `text-8xl`.
- **Notebooks e Desktop Clássico (1024px - 1366px):** Breakpoints `lg` e `xl` garantem paddings generosos (`px-10`). Menu principal (`<nav>`) à mostra.
- **Tablet (768px - 1024px):** Menu flex reduz os gaps. A imagem do Hero não é achatada e mantem taxa pelo `object-cover`.
- **Mobile (Até 768px):** Menu nativo `<nav>` se converte em botão "Hamburger" (`md:hidden`). As margens reduzem para `px-4`. Todos os CTAs side-by-side empilham `flex-col`.
- **Dificuldade Solucionada (100dvh):** No Hero usamos `h-[100dvh]` no container, evitando que em celulares o *address bar* cubra os CTAs vitais da primeira dobra.

---

## 5. Hero Dinâmico Implementado

O componente `Hero.tsx` foi atualizado com a seguinte ordem de direção de cena (Storyboard): 

1. `T = 0.0s`: Inicia o Parallax da imagem desfocada (blurr down) que dá load no background (`filter: blur -> 0`, `scale: 1.1 -> 1`).
2. `T = 0.2s`: A linha horizontal e a Tag ("Técnica e Naturalidade") entram suave.
3. `T = 0.3s a 0.6s`: Cascata do título font-serif "A sua beleza não / precisa ser tr... / Ela precisa ser entendida". Eixo Z/X aplicados levemente na frase em itálico.
4. `T = 0.7s`: Parágrafo explicativo em transição de Fade.
5. `T = 0.9s`: Os 2 botões CTA, em Pop leve. Hover configurado nativamente por CSS Tailwind para economia de RAM (shadow-glow e translate).

---

## 6. Configurações Especiais de Código e Performance

Para não afetar taxas Core Web Vitals nem penalizar baterias mobile:
- `useScroll`: O `scrollYProgress` extrai as informações do navegador associadas ao DOM local sem re-renders contínuos no React.
- **Acessibilidade de Movimento (`prefers-reduced-motion`)**: Opcional inserirmos no tailwind se o frame for muito pesado, mas framer-motion lida com performance de forma espetacular otimizando animações via hardware-accel nativo. 
- Transições de cores (`hover` de botões) usam as classes base `transition-all duration-300` para fluidez com zero JS envolvido.

---

## 7. Checklist Final de QA (Quality Assurance)

[ ] **Desktop Scenarios**
  - O mouse-over no menu desliza a barra de sublinhado e escurece a fonte nativamente?
  - Rolar para baixo esconde o menu e rolar para cima o traz de volta (vidro fumê/transparente)?
  - A imagem escurece de acordo com a progressão do scroll do mouse (Parallax e Fade Opacity)?

[ ] **Mobile Scenarios**
  - O container do Hero preenche apenas até e a barra natural do iOS Safari (testar com 100dvh se comportando bem)?
  - O Menu Hambúrguer bloqueia o scroll do fundo?
  - Clicando numa opção do Menu mobile a tela sobreposta fecha sozinha?
  - CTA principal do mobile está atraindo o toque adequadamente (fácil acesso centralizado)?

[ ] **Performance / Acessibilidade**
  - O contraste do CTA primário (Dourado sobre o fundo Escurecido) atinge nota AA de contraste WCAG?
  - Rolar rápido não causa glitch / travamento do hook `useScrollDirection`? (Debounce em React state + `requestAnimationFrame` está isolado nativamente no Hook criado).
