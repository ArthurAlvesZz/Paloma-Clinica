# Estratégia de Experiência: Mapa da Harmonia Facial

## 1. Título da Seção
A Harmonia tem um mapa.

## 2. Subtítulo
Avaliação geométrica global para naturalidade contínua.

## 3. Copy de abertura
O rosto humano é um complexo sistema de pesos, luzes e sombras. Preencher um ponto isolado sem analisar a tensão global é o que causa distorções estéticas. Explore o mapa interativo e compreenda como a clínica da Dra. Mariana analisa a arquitetura da sua beleza.

## 4. Layout Desktop
- Fundo escuro premium (`bg-stone-950`).
- Lado esquerdo: Uma interface visual estilo *Blueprint* ou Raio-X minimalista de uma face feminina, com 9 "Hotspots" (pontos pulsantes ou dourados discretos).
- Lado direito: Área de conteúdo dinâmico (Painel de Análise). Ao passar o mouse ou clicar em um Hotspot, a seção à direita substitui suavemente os dados da região analisada.
- O diferencial é que o painel possui divisões estritas de: Queixa, Análise Técnica, Abordagem e Segurança Ética.

## 5. Layout Mobile
- Face interativa no topo reduzida.
- Carrossel horizontal de botões/chips com os nomes das áreas (Testa, Lábios, etc.) logo abaixo.
- Card vertical revelado contendo toda a explicação da área clicada.

## 6. Comportamento de Interação
O mapa *não diagnostica* o paciente. Ele educa. A interação encoraja a paciente a pensar "no todo", distanciando-se do "sintoma" (ruag no olho) e entendendo o "causador" (falta de suporte malar).

## 7. Animações
- Linhas geométricas de eixo (Golden Ratio) girando lentamente na face.
- Pontos de "scan" pulsando (SVG ripples de opacidade).
- `AnimatePresence` do Framer Motion garantindo troca fluida (fade e leve slide X) entre os conteúdos ao trocar de região no painel ativo.

## 8. Microcopy (Sinalização Premium)
- "Mapeamento Estrutural Local"
- "Zonas de Intervenção Preventiva"
- "Protocolos de Segurança Absoluta"

## 9. JSON de Conteúdo
```json
[
  {
    "id": "testa",
    "nome": "Terço Superior e Glabela",
    "queixas": "Vincos horizontais e expressão constante de 'brava' ou preocupação.",
    "explicacao": "A musculatura do terço superior é hipercinética. Ao contrair repetidamente durante anos, cria fraturas definitivas na derme (rugas estáticas).",
    "abordagens": "Modulação muscular para repouso seletivo e prevenção de fraturas dérmicas.",
    "seguranca": "A avaliação médica define a dosagem exata para aliviar a tensão sem congelar sua expressão genuína ou peso de pálpebra.",
    "cta": "Mapear terço superior",
    "x": 50,
    "y": 18
  },
  {
    "id": "olheiras",
    "nome": "Olheiras (Calha Lacrimal)",
    "queixas": "Olhos fundos, aspecto encovado e escurecimento pigmentar associado.",
    "explicacao": "Com a reabsorção do osso e das bolsas de gordura profundas, perde-se a base de apoio, formando uma sombra real abaixo dos olhos.",
    "abordagens": "Estruturação profunda do suporte midface, skinboosters locais e clareamento.",
    "seguranca": "O preenchimento mal executado nesta área puxa água e causa 'bolsas edemaciadas'. Atuamos nas bases estruturais profundas com máxima cautela.",
    "cta": "Investigar olhar profundo",
    "x": 50,
    "y": 42
  },
  {
    "id": "malar",
    "nome": "Sustentação Malar (Bochechas)",
    "queixas": "Sensação do rosto estar 'derretendo', acentuação do bigode chinês.",
    "explicacao": "A queda do coxim malar puxa toda a anatomia inferior, formando o bigode chinês. Preencher o bigode sem erguer o malar causa o rosto inflado.",
    "abordagens": "Pontos de ancoragem com preenchedores híbridos e bioestimuladores verticais.",
    "seguranca": "Rejeitamos preenchimento esférico amplo. Os pontos recriam a sustentação e luz (Top Model Look) de forma inteiramente natural.",
    "cta": "Avaliar sustentação",
    "x": 25,
    "y": 50
  },
  {
    "id": "labios",
    "nome": "Arquitetura Perioral (Lábios)",
    "queixas": "Afinamento natural da boca, contorno borrado ou rugas estilo código de barras.",
    "explicacao": "A hidratação do labial e a moldura dérmica se afunilam, perdendo a projeção anatômica original da sua fase mais jovem.",
    "abordagens": "Reposição de hidratação, eversão de contorno sem volumização absurda, tratamento de linhas.",
    "seguranca": "Respeitamos a proporção divina dos lábios (inferior levemente maior) para garantir classe. Recusamos bicos anatômicos impossíveis.",
    "cta": "Avaliar harmonia labial",
    "x": 50,
    "y": 70
  },
  {
    "id": "mandibula",
    "nome": "Contorno Mandibular",
    "queixas": "Pescoço unindo-se ao rosto sem limite claro, perda de imponência lateral.",
    "explicacao": "A flacidez associada à flacidez desce se escorando sobre a mandíbula, escondendo o osso natural de divisão.",
    "abordagens": "Fios de tração de reposicionamento e marcação angular milimétrica.",
    "seguranca": "Avaliação estrita contra a masculinização extrema do rosto feminino (o excesso de queixo e mandíbula distorcem o acolhimento do traço feminino).",
    "cta": "Mapear ângulo mandibular",
    "x": 80,
    "y": 75
  },
  {
    "id": "mento",
    "nome": "Mento (Queixo)",
    "queixas": "Queixo retraído ou perda total de proporção no avanço do rosto perfilado.",
    "explicacao": "Para que boca e nariz tenham beleza matemática no perfil, o queixo é o referencial de base, segurando muito da flacidez da papada.",
    "abordagens": "Projeção cefalométrica mentoniana com produtos de altíssima densidade temporal.",
    "seguranca": "Mudanças no queixo impactam 100% da leitura inconsciente do pescoço. Agimos com projeções escalonadas.",
    "cta": "Simetrizar terço inferior",
    "x": 50,
    "y": 88
  },
  {
    "id": "pele",
    "nome": "Estrutura Dérmica Transversal",
    "queixas": "Pele seca, marcações em craquelê, manchas ou opacidade geral.",
    "explicacao": "A 'lona do quadro' perde o metabolismo reprodutivo de colágeno fibrilar com a idade, envelhecendo por exposição cumulativa.",
    "abordagens": "Gerenciamento tecidual sistêmico, bioestimuladores fluidos e hidratação cutânea (Skinbooster).",
    "seguranca": "Produzir colágeno não ocorre do dia para a noite. A paciente entende e embarca em um tratamento duradouro real.",
    "cta": "Iniciar regeneração dérmica",
    "x": 10,
    "y": 25
  }
]
```

## 10. Componentes React
- Framer Motion para `<AnimatePresence>` ativo do card de conteúdo.
- Mapa de coordenadas SVG escaláveis (pontos x/y adaptados em proporção percentual do contêiner) para serem botões interativos absolutos sobre SVG anatômico.

## 11. Cuidados éticos
- Explicitamos "Avaliação Médica" no botão CTA e texto. Toda seção finaliza não com "Faça esse tratamento", mas sim com "Avaliar e Mapear".

## 12. CTA para Quiz
O Quiz é ativado com "Âncora Parametrizada" ou envio passivo da intenção local, chamando o preenchimento de diagnóstico final na base.
