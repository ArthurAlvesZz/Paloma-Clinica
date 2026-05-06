# Reestruturação Definitiva da Home: Dra. Mariana Mattos

Este documento consolida a arquitetura final da página inicial, focada no posicionamento premium, na eliminação de redundâncias e no aumento da conversão qualificada. A narrativa foi redesenhada para conduzir a paciente de um estado de "medo/objeção" até a "segurança tátil", culminando em um único funil de agendamento (A Análise Facial).

---

## 1. Hero cinematográfico
- **Frame atual de referência:** 001–002
- **Objetivo estratégico:** Impacto imediato, filtro de público (luxo), posicionamento científico e calmo.
- **Título final:** A sua beleza não precisa ser transformada. Ela precisa ser entendida.
- **Subtítulo final:** Harmonização Facial em Uberlândia fundamentada em matemática, biologia celular e respeito absoluto à sua identidade original.
- **Copy completa:** [Apenas os Títulos Principais e uma microcopy no botão].
- **Layout recomendado:** Tela cheia (100vh), centralizado, muito "clear space".
- **Elementos visuais:** Fundo em vídeo cinematográfico contínuo e em câmera lenta, ultra-esmaecido (`bg-stone-950/70` overlay) para não conflitar com a tipografia branca e dourada.
- **Animações:** *Fade-in* revelando o texto palavra por palavra (*stagger* longo).
- **CTA principal:** Inicie seu Planejamento Facial (botão Ghost que ancora para a seção da Análise).
- **O que remover do conteúdo atual:** Remover os testes/variações múltiplas que poluem o código (apenas um Hero definitivo é necessário). 
- **O que manter do conteúdo atual:** A tipografia Playfair e o sombreado escuro que dá leitura perfeita.
- **Observação ética:** Transmite a promessa baseada em ciência (entendimento) e não em milagres ou procedimentos irreversíveis.
- **Observação técnica para implementação:** `next/image` ou `video` com `preload="auto"` e `muted loop playsinline`.

## 2. Medo do artificial
- **Frame atual de referência:** 003
- **Objetivo estratégico:** Criar *rapport* profundo. Validar o elefante na sala (overfilled syndrome). Puxar a paciente pela dor emocional, não pela física.
- **Título final:** Você quer melhorar, mas tem medo de perder a sua essência?
- **Subtítulo final:** O receio de rostos inflados e padronizados é o mais comum — e o mais justificado — de quem nos procura.
- **Copy completa:** O mercado nos ensinou a temer agulhas por conta do excesso de produtos. Nós entendemos você. Aqui, o sucesso não é medido por transformações bruscas, mas pelos elogios de quem nota seu descanso sem conseguir adivinhar o que você fez.
- **Layout recomendado:** Um oásis de luz. Fundo claro (`bg-stone-50`), texto grande e centralizado como um editorial da revista *Vogue*, com margens extremas (padding alto).
- **Elementos visuais:** Exclusivamente tipográfico, sem imagens de intervenções. Foco na absorção da leitura.
- **Animações:** Revelação de opacidade vinculada ao scroll da usuária (`useTransform` e `useScroll`).
- **CTA principal:** Nenhum (Deixe-a concordar intimamente e descer a página).
- **O que remover:** Qualquer CTA solto de "Fale no WhatsApp".
- **O que manter:** A sensibilidade e o humanismo da comunicação original.
- **Observação ética:** Atende a normativas não falando "meu método é o melhor", mas sim "evitamos a padronização".
- **Observação técnica:** Utilizar Componente React de animação *viewport* text-reveal para revelar a frase principal enquanto rola.

## 3. Manifesto de naturalidade
- **Frame atual de referência:** 004–005 e 012 (Fusão)
- **Objetivo estratégico:** Posicionar a filosofia da Doutora como a vacina contra o "Medo do Artificial".
- **Título final:** O excesso denuncia. A precisão empodera.
- **Subtítulo final:** Ser natural não é obra do acaso, é uma rígida decisão técnica.
- **Copy completa:** Adicionar volume nem sempre significa adicionar juventude; na maioria das vezes, adiciona peso ao rosto. A beleza indetectável se constrói reposicionando estruturas nos pontos exatos de alavancamento. Por respeitar sua biologia, não orçamos "litragens" genéricas sem avaliação presencial e dizemos 'não' a pedidos que comprometam a sua identidade.
- **Layout recomendado:** Lado esquerdo tipográfico agressivo; lado direito blocos finos com os princípios (O que não fazemos).
- **Elementos visuais:** Linhas e bordas muito finas dividindo princípios. Tons de cinza e pedras preciosas foscas.
- **Animações:** Os itens "O que não fazemos" podem sofrer leve destaque no *hover*.
- **CTA principal:** Conheça nossa metodologia (Micro-âncora de scroll local).
- **O que remover:** As enormes grades fechadas de "Limites Éticos" que causam fadiga; transformá-los em três ou quatro parágrafos de manifesto diretos nessa seção.
- **O que manter:** A fortíssima posição de "negação clínica como demonstração superior de cuidado" da concorrência ética.
- **Observação técnica:** CSS local simples.

## 4. Método Proporção Natural
- **Frame atual de referência:** 006
- **Objetivo estratégico:** Apresentar a anatomia e o processo intelectual por trás da seringa.
- **Título final:** O Método Proporção Natural
- **Subtítulo final:** A matemática estrutural anterior à agulha.
- **Copy completa:**
  1. Análise Facial 360° (Mapeamento ósseo e muscular)
  2. Planejamento com Intenção (Decidindo onde intervir, e focando ondo NÃO intervir)
  3. Execução Precisa (Protocolos mínimos de produto, no vetor máximo de tensão)
  4. Evolução (Lapidação celular através de bioestímulos)
- **Layout recomendado:** *Sticky Scroll* lateral.
- **Elementos visuais:** A face SVG paramédica, cujos traços (linhas douradas) se desenham baseados no scroll enquanto a paciente lê a etapa.
- **Animações:** `pathLength` de 0 a 1 do SVG.
- **CTA principal:** Fale com a Clínica (Botão ghost translúcido ao final das etapas).
- **O que remover:** A tentativa de misturar a recepção do UMC nesse método. (Recepção vai para a Jornada).
- **O que manter:** O Sticky scroll já construído!
- **Observação técnica:** `position: sticky` no contêiner SVG. Avaliar perfomance no Mobile e possivelmente fixar/esmaecer o SVG no topo do viewport durante as etapas.

## 5. O que você deseja melhorar? (Queixas + Tratamentos)
- **Frame atual de referência:** 007–008 e 009–010 (Fusão Completa)
- **Objetivo estratégico:** Vender a ponte, não as vigas. Unir a dor da paciente ao antídoto clínico em um *hotspot* para evitar desconexão.
- **Título final:** Suas queixas encontram respostas baseadas em ciência.
- **Subtítulo final:** O incômodo de ontem pode ser dissipado com pequenos vetores estratégicos.
- **Copy completa:** (Basear num sistema híbrido)
  *   **Dor:** Rosto Cansado e Derretido -> **Solução:** Reestruturação Malar e Pontal. *"Suavizamos sombras sem engessar as emoções."*
  *   **Dor:** Lábios finos e rugas código de barras -> **Solução:** Arquitetura Labial Sustentada. *"Volumetria que obedece à sua musculatura oral e hidrata de dentro para fora."*
  *   **Dor:** Flacidez Profunda -> **Solução:** Os Bioestimuladores ("Sua Poupança de Colágeno").
- **Layout recomendado:** Acordeão Vertical (*Tabs*) Largo. A esquerda o Menu de Queixas (`Rosto Cansado`, `Lábios Desenhados`). Ao lado direito, abre-se a solução, com um card textual de prescrição e um leve fundo visual.
- **Elementos visuais:** Uso de fotografias focadas em feições, minimalistas, que transitam conforme a Tab clicada.
- **Animações:** `AnimatePresence` do Framer Motion para re-renderização cruzada ao trocar a queixa no menu.
- **CTA principal:** Tenho esta queixa (Vinculado ao card, lança para o Quiz com pré-contexto das queixas se possível).
- **O que remover:** Catálogos técnicos isolados como "Toxina Botulínica", trocando por "Alívio Preventivo e Musculatura Sereníssima".
- **O que manter:** O catálogo minucioso das dores femininas.
- **Observação ética:** Frisar em notas de rodapé dos cards que a prescrição depende da avaliação final biológica em clínica.

## 6. Mapa da Harmonia Facial
- **Frame atual de referência:** N/A (Novo ou implícito no sistema)
- **Objetivo estratégico:** Mostrar alta tecnologia de análise métrica (prova de domínio).
- **Título final:** A Harmonia tem um mapa.
- **Subtítulo final:** Avaliação geométrica global para naturalidade contínua.
- **Copy completa:** A transição de luz, as áreas ligamentares retentoras e a estrutura mandibular. Olhamos para vetores dinâmicos de sorrisos que nenhum preenchimento deveria imobilizar.
- **Layout recomendado:** Uma "fotografia dark" no centro ocupamentos 40% da tela, com pontos radiais (hotspots) que expandem caixas de informação minúsculas.
- **Elementos visuais:** Design circular, tons escuros de raio-x fotográfico.
- **Animações:** Pulsos geométricos nos marcadores.
- **CTA principal:** Nenhum. Peça de autoridade bruta.
- **Observação técnica:** Absolute positioning dos hotspots em percentuais calculados. Otimizar carregamento.

## 7. A Experiência Mariana Mattos (Jornada)
- **Frame atual de referência:** 013–015
- **Objetivo estratégico:** Cuidar do subconsciente (conforto, cheiro, paz de espírito, café moído, amenidades, alívio de medo e dor).
- **Título final:** O ritual do cuidado antes da transformação.
- **Subtítulo final:** A experiência high-end em Uberlândia, para mentes e peles que merecem total imersão e exclusividade.
- **Copy completa:** O ambiente UMC pensado para o seu repouso; métodos analgésicos que tangenciam um "Pain-Management" absoluto (sem sofrimento); O chá acolhedor, o silêncio de escuta. A sua visita é privada, pontual e focada integralmente em sua história.
- **Layout recomendado:** Grid Fotográfico Curvo de Imagens Asimétricas e luxuosas de texturas ("Vogue Living"). Intercaladas com brevíssimos parágrafos.
- **Elementos visuais:** Fotos da clínica, poltrona macia, máquina de café, detalhe do jaleco ou mãos de luvas brancas. Cor de fundo `bg-stone-100`.
- **Animações:** Deslizamento lateral em loop lento.
- **CTA principal:** Conheça nossa estrutura (Abre lightbox ou direciona à reserva).
- **O que remover:** Os "Passos 1, 2, 3" numéricos, pois conflitam com a numeração do "Método". Esta narrativa deve ser puramente atmosférica e não-linear.

## 8. A mão que cuida, o olhar que vê (Dra. Mariana)
- **Frame atual de referência:** 011
- **Objetivo estratégico:** Conexão interpessoal (*Human-to-Human*). Todo aquele aparato acima precisa de um orquestrador. E a paciente escolhe o médico.
- **Título final:** A mente por trás da técnica.
- **Subtítulo final:** Dra. Mariana Mattos – CRO MG 47600
- **Copy completa:** Especialista em Harmonização Ouro e Odontologia Estética Avançada pela Mandic. "Considero o detalhe a parte que não admite atalhos..." [Breve texto com posicionamento visionário, não de currículo cru].
- **Layout recomendado:** Imagem vertical (*portrait*) em tom épico alinhada à direita, texto à esquerda em grades bem alinhadas. Marcação visual de assinatura.
- **O que manter:** As tags de credenciais limpas do componente atual dão força gigantesca de SEO e confiança.
- **Observação técnica:** Foto isolada usando `next/image` otimizada.

## 9. Resultados que respeitam sua identidade (Antes/Depois Interativo)
- **Frame atual de referência:** (Implementação pré-requisito baseada no componente `#SecaoAntesDepois`)
- **Objetivo estratégico:** Tangibilização visual final (Estudo de Caso). O prego no caixão de qualquer objeção técnica da paciente ("Aqui eu confio").
- **Título final:** Resultados que não precisam gritar.
- **Subtítulo final:** Avalie as transições de luzes baseadas pela nossa reconstrução arquitetônica.
- **Layout recomendado:** O módulo slider horizontal que permite puxar a barra da direita pra esquerda e ver repouso *versus* harmonia do após-método.
- **Elementos visuais:** Controle (handle) delicado com micro setas. Legenda do "Porque mudou, sem dizer o material X infundado".
- **CTA principal:** Visualizar meu próprio potencial de proporção.

## 10. Análise Facial Inicial (O Funil Ouro - Quiz)
- **Frame atual de referência:** 016
- **Objetivo estratégico:** Converter o desejo da leitora que rodou o site todo, extraindo *leads* com informações valiosas e contexto total. Tudo o que o site prometeu é processado aqui.
- **Título final:** Dê o primeiro passo para resgatar o seu contorno natural.
- **Subtítulo final:** Realize este mapeamento em 2 minutos e nós encaminhamos seu diagnóstico prévio ao planejamento exclusivo via atendimento VIP.
- **Copy completa:** [Integrando o Quiz estruturado de Queixas atuais e Coleta de Nome + Phone].
- **Layout recomendado:** Tela isolada e autocontida sem distrações. "Interface Modal" simulada; clean-design. A aba escura cria um foco absoluto.
- **Animações:** *Scale-out* a cada pergunta.
- **CTA principal:** Concluir e Acionar o Atendimento VIP.
- **O que remover:** Qualquer botão genérico concorrente na interface ao redor.
- **Observação técnica:** Assegurar que ao concluir com sucesso o quiz submeta os dados corretamente na API de background e gere um link contextual que chame instantaneamente a janela do whatsapp ou app WA já injetando dados.

## 11. FAQ Premium
- **Frame atual de referência:** 017–018
- **Objetivo estratégico:** Preencher lacunas logísticas que causam resistência (dor, repouso, preços absolutos proibidos de postar).
- **Título final:** Transparência desde o primeiro instante.
- **Layout recomendado:** Acordeões fechados, expandem com Framer Motion (*Height* em animação spring). Somente linha inferior sutil; minimalismo sem caixas que simulem "chat".
- **Conteúdo vitalícia:**
  - Qual a durabilidade média? (Sem milagres)
  - Quais cuidados após? (Nenhum grande restrição)
  - Como avaliamos o orçamento? (Presencial).

## 12. CTA Final + Contato
- **Frame atual de referência:** 019 e 020–025
- **Objetivo estratégico:** Para o perfil pragmático de alto nível. Uma âncora constante ao pé do documento e local físico do UMC para Google Maps / Waze de fácil acesso.
- **Título final:** A precisão tem um local. Permita-se ser avaliada com requinte.
- **Layout recomendado:** Rodapé escuro, robusto com o Mapa Vetorial e os links legais obrigatórios de Política de Privacidade.
- **CTA principal:** "Agendar Agora pelo Telefone" (WA Direto Puro, o caminho bypass).

---

## 🏗 Síntese Estratégica e Solução de Gargalos

### Nova Narrativa
1. **Impacto e Segurança (Seções 1 e 2):** Agarram a atenção do público correto filtrado por "não gostar do artificial".
2. **Razão e Método (Seções 3 e 4):** A ciência descontrói que "não foi um erro, foi padronização de agulhada". Nós somos diferentes.
3. **Ponte entre Solução e Emoção (Seções 5 e 6):** Conecto minha dor nas bochechas que caíram com 'reposicionamento'.
4. **Relacionamento e Luxo (Seções 7 e 8):** Não estou só num consultório branco frio; é hospitalidade luxuosa com currículo excelente.
5. **Decisão Incontestada (Seção 9):** Vi fotos sublimes na prática que validam o meu desejo. Sem exagero. Posso confiar pra mim. 
6. **Ação Guiada (Seções 10, 11 e 12):** Avaliação Quiz para qualificação, ou botão direto de emergência via Bypass. Sem labirintos confusos.

### Fusões e Remoções Táticas
- **Fundidos:** `Manifesto de Naturalidade + O "O Que Não Fazemos" Ético`. Era exaustivo letreiros sobre "Proibidos isso, Não àquilo". Incorporamos toda a conduta da Dra. numa grande premissa ("Precisão Empodera").
- **Fundidos:** `Doenças (Queixas) + O Remédio (Tratamentos)`. Se listamos ambos distantes não retém leitora de 1 minuto em tela mobiel. 
- **Removidos:** Botões pulverizados perdidos de "Contacta-nos" durante o meio de blocos textuais antes da pessoa entender de fato o Método. Reduz taxa de bounce gerada por clique compulsivo prematuro .

### Como resolver o "Conflito de Dois Caminhos" (Quiz x WhatsApp Direto)?
**Regra do Contexto Absoluto:**
*   Em seções onde ela está *estudando a metodologia* e se descobrindo (Método, Queixas, FAQ), o botão primário é SEMPRE UMA ÂNCORA (`Fazer minha Análise de Proporção / Quero me Mapear`) que chuta ela para o **Bloco 10 (Quiz)**. Essa usuária vai compilar todos os pensamentos e gerar um lead de ouro qualificado no painel da Dra., caindo no WhatsApp com a resposta pronta.
*   Enquanto o botão do rodapé físico, o Navbar Flutuante e a seção final do footer recebem a etiqueta de **Ação Direta Bypass** (`Agendar Agora | WhatsApp`). Isso atende à ex-paciente ou aquela que está apressada, que não quer ler, quer marcar rápido o retoque dela de toxina. Elas não caem no mesmo momento cognitivo.

### Como reduzir a Fadiga de Scroll?
1. Transformando excesso de pilares textuais longos (Seção 5 - "Catálogo") em sistemas interativos esmagados (TABS), que condensam 5 telas de altura (vh) numa única tela interativa horizontal expansiva baseada em cliques.
2. Contraste e Quebra da Luz (Zebra Styling): O cérebro pausa de ler blocos escuros enormes se nós quebrarmos subbitamente por um clarão branco no limpo. Intercaler os fundos `stone-950` com blocos ultra curtos `stone-50` nas seções 2 e 7, dá um reinício neural e respiro ocular na rolagem no Mobile e Desktop.
3. Trocar longos "1, 2, 3 passos da jornada" por 1 Grid de 5 Fotos Elegantes e Atmosféricas mudas. O cérebro descansa olhando pra poltrona luxuosa e xícara de café. O descanso garante que se alcançe o Quiz, sem dropout no caminho.
