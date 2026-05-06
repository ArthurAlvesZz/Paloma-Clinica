# Planejamento Estratégico: Seção de Resultados Interativos

## 1. Nome ideal da seção
Transparência Clínica (ou "A Arte da Sutileza")

## 2. Objetivo estratégico da seção
Tangibilizar o "Método Proporção Natural" através de provas visuais incontestáveis, demonstrando que é possível obter rejuvenescimento e embelezamento sem perder a identidade ou ficar com aspecto congelado/inflado.

## 3. Melhor posição dessa seção dentro da Home
**Posição 9**, logo após "A mão que cuida, o olhar que vê" (Autoridade da Dra.) e antes da "Análise Facial Inicial" (Quiz). Neste ponto da narrativa, a paciente já entendeu o método, já confia na profissional e precisa apenas da validação visual para ter certeza de que o estilo da médica corresponde ao seu gosto pessoal.

## 4. Título principal
Resultados que não precisam gritar.

## 5. Subtítulo
O verdadeiro luxo é quando ninguém percebe o que foi feito, mas todos notam que você está radiante.

## 6. Copy curta de abertura
Não publicamos transformações exageradas nem galerias extensas que ferem a privacidade de nossas pacientes. O que você verá abaixo são fragmentos de nossa filosofia clínica: o resgate minucioso da arquitetura facial. Deslize para observar a devolução do contorno, a suavização de sombras e a preservação total da identidade.

## 7. Estrutura completa da seção
1. **Cabeçalho:** Título, subtítulo e copy de abertura centralizados, com muito respiro (`bg-ivory` ou `bg-stone-50`).
2. **Navegador de Categorias (Filtro):** Pequenos botões elegantes (ex: "Estruturação", "Descanso do Olhar", "Qualidade Dérmica").
3. **Área Interativa (Slider):** O componente principal ocupando uma largura generosa, mas não tela cheia, para manter a proporção da foto.
4. **Legenda Clínica:** Abaixo ou ao lado do slider, explicando brevemente qual foi o foco arquitetônico do caso (ex: "Reposição malar sutil" ao invés de "4ml de ácido hialurônico").
5. **Disclaimer Ético:** Texto em tipografia menor e cor discreta.
6. **CTA:** Chamada sutil para o agendamento/avaliação.

## 8. Como apresentar os casos/resultados
- **Foco Analítico:** Não usar fotos de rosto inteiro sorrindo brilhantemente artificial. Usar fotos com iluminação clínica padronizada, fundo neutro ou preto, focando no recorte da face (ex: terço médio e inferior).
- **Olhar Clínico:** Mostrar a diferença na textura da pele e na ancoragem dos tecidos, não apenas em "ter lábios maiores".

## 9. Como deve funcionar o slider interativo antes/depois
- A imagem base (inferior) é o "Depois". A imagem sobreposta (superior) é o "Antes".
- Um contêiner com `overflow-hidden` controla a largura visível da imagem do "Antes".
- Ao mover o mouse sobre a imagem (desktop) ou arrastar o dedo (mobile), a largura do contêiner superior se ajusta dinamicamente baseada na posição do cursor/touch.

## 10. Detalhes visuais da interface
- Cantos elegantemente arredondados (`rounded-[2rem]`).
- Borda finíssima (`border border-stone-200/50`).
- Sombra projetada extremamente difusa e leve.

## 11. Estilo do handle/barra divisória
- Uma linha vertical branquíssima, opacidade 80%, de apenas 1px de espessura.
- No centro da linha, um controle sutil: um círculo de fundo translúcido (glassmorphism) contendo duas setinhas muito finas (ícones ChevronRight e ChevronLeft) em dourado discreto (`stone-gold`). Sem caixas gigantes.

## 12. Layout desktop
- A seção de imagem e a legenda podem dividir o layout em um grid assimétrico (Ex: lado esquerdo com 60% para o slider interativo, lado direito com 40% contendo a explicação do caso em tipografia serifa com muito espaçamento entre linhas).

## 13. Layout mobile
- O slider ocupa 100% da largura, com a legenda vindo logo abaixo. 
- O arrastar no mobile não deve engatilhar o scroll vertical da página (utilizar `touch-action: none` no componente do slider, ou focar no evento de arrastar na horizontal apenas).
- Labels flutuantes sutis ("Antes" e "Depois") para guiar o usuário. 

## 14. Microinterações
- O controle deslizante (handle) acompanha o cursor do mouse fluidamente.
- Quando a foto não está sendo hoverada/recebendo touch, o divisor pode pulsar gentilmente para indicar interatividade ou ficar posicionado em 50%.
- Ao mudar de categoria de tratamento, o slider realiza um fade-in e reseta sua posição no centro.

## 15. Animações suaves da seção
- *Fade in* na entrada do slider utilizando framer motion.
- Transição cruzada suave ao alternar as imagens ("Estudo de caso 1" para "2").

## 16. Aviso ético recomendado
(Texto em rodapé do bloco, cinza claro `stone-400`, fonte `text-[10px]`):
*Compromisso Ético: Em reverência à biologia humana e às normas do Conselho Federal de Odontologia, reforçamos que os resultados apresentados são inerentes à constituição anatômica desta paciente específica. A Harmonização Facial não padroniza; portanto, não existem garantias de resultados idênticos em fisiologias diferentes. Imagens autorizadas.*

## 17. CTA principal da seção
"Permita que avaliemos a sua anatomia" (Aponta para o Quiz ou Rota de WhatsApp).

## 18. CTA secundário, se fizer sentido
"Compreender a Filosofia da Dra." (Leva para a seção *A mão que cuida*).

## 19. Sugestão de categorias de casos
1. Estruturação Zigomática (Contorno do Malar).
2. Refinamento de Lábios (Arquitetura Labial).
3. Efeito Lifting (Reposição Tecidual).
4. Viço e Textura (Qualidade de Pele e Bioestímulo).

## 20. Como integrar essa seção com a narrativa da restante da Home
Essa seção deve atuar como o "Desfecho Concreto". Se as seções anteriores foram intelectuais (explicando como o método é lógico, matemático e seguro), esta seção vira a página provando visualmente. O texto deve justificar a foto: se antes falamos de "vetores de luz e sombra num rosto reestruturado", a imagem deve mostrar luz incidindo sobre as maçãs do rosto na foto de resultado.

## 21. Como evitar que essa seção fique apelativa
- **Luz:** Luz do "Antes" deve ser IGUAL à luz do "Depois". Fotos éticas não manipulam iluminação para parecer melhor, e esse capricho é visto como luxo.
- **Micro-Expressões:** O paciente não deve ficar sorrindo no depois. Expressão natural em ambas, avaliando pura arquitetura facial.
- Nunca usar palavras superlativas (Incrível, Mágico, Perfeito).

## 22. Recomendação de acessibilidade
- A linha separadora (slider) deve poder ser movida via teclado (teclas Direita e Esquerda) adicionando `tabIndex={0}` ao handle.
- Atributos `aria-label` descritivos da imagem antes e depois ("Foto facial demonstrando flacidez pre-tratamento" e "Foto demonstrando repouso facial pós-tratamento com vetor natural"). 
- Atributo `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow` no slider.

## 23. Sugestões técnicas para implementação
**Frameworks e Bibliotecas:**
- Next.js: Para estrutura e imagens performáticas (`<Image />`). Usa a prop `fill` e `object-fit: cover`.
- Framer Motion: Animações de Hover e Layout. Embora possa utilizar o estado para o slider interativo, recomenda-se criar o cálculo baseado em posição relativa de eventos (`onMouseMove` no wrapper).
- Tailwind CSS: Para grid layout e aparência clean. Tailwind fornece atalhos poderosos como `.inset-0`.

**Técnica do Divisor (Slider):**
Crie um Container Flexível Relativo. Adicione as duas imagens posicionadas absolutamente (`inset-0`).
A imagem de baixo é o DEPOIS. 
A imagem de cima é o ANTES e o contêiner dela deve ter `pointer-events-none` se colocarmos as interações num wrapper invisível acima dela. Usar uma propriedade de estilo `width: ${percentual}%` associada com `overflow-hidden` para que ela seja cortada dinamicamente. Um separador também div absolute à esquerda de `%` com cursor `col-resize`.

---

# Versões Criativas (Bônus)

### 3 versões de Título da seção:
1. Resultados que não precisam gritar.
2. A prova incontestável da Proporção Natural.
3. Arquitetura Facial, na Prática.

### 3 versões de Subtítulo:
1. O verdadeiro luxo é quando ninguém percebe o que foi feito, mas todos notam que você está radiante.
2. Não transformamos feições. Devolvemos a luz a onde repousava o tempo.
3. O melhor preenchimento é o "invisível". Confira a elegância de não padronizar traços.

### 3 versões de Microcopy do CTA:
1. Descubra o planejamento ideal para o seu rosto
2. Agende sua análise arquitetônica
3. Desejo este nível de cuidado com minha beleza

### 3 Ideias de Apresentação Visual dessa seção:
1. **Vertical Elegance:** Retratos de meio a meio lado a lado e o slide se arrastando horizontalmente revelando, os labels "Before" e "After" minimalistas de lado;
2. **Revista Editorial:** Imagem "Antes e Depois" com uma moldura larga branca como uma pintura, parecendo capa da Vogue, as anotações do "estudo de caso" apresentadas de forma cursiva abaixo delas;
3. **Scan Biométrico:** O slider tem uma pequena linha reta dourada super fina acesa na frente, parecendo a linha de um scanner percorrendo, conectando-se diretamente ao discurso tecnológico do Método.
