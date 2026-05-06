# Master Plan: A Home Premium Definitiva da Dra. Mariana Mattos

Este é o documento arquitetural final, criado por um conselho de especialistas em Estratégia de Marca, UX/UI, Copywriting, Motion Design e Engenharia de Software. Ele define a experiência completa da Home Page, desenhada meticulosamente para transmutar o medo e a incerteza do paciente em desejo, confiança e conversão.

**Posicionamento Central:** "Harmonização facial com Proporção Natural."
**Conceito Guardião:** "Harmonização facial começa muito antes da agulha."
**Frase-Guia:** "Planejamento, técnica e proporção para realçar sua beleza sem perder sua identidade."

---

## 1. Hero Cinematográfico
- **Objetivo Estratégico:** Arrebatar o usuário no primeiro segundo. Estabelecer o tom de "Clínica Boutique", separar a marca do mercado de massa e induzir calma.
- **Copy Completa:** 
  - *Label Superior:* Experiência em Harmonização Funcional e Estética
  - *Headline:* A sua beleza não precisa ser transformada. Ela precisa ser entendida.
  - *Subheadline:* Harmonização Facial em Uberlândia baseada em matemática, biologia e respeito absoluto à sua identidade original.
- **Layout & Visual:** Background de vídeo super sutil (mulher sorrindo naturalmente ou a Dra. Mariana avaliando uma face) em câmera lenta, escurecido e em tons quentes. Textos centralizados com forte tipografia serifa.
- **Animações:** *Fade-in* profundo. O texto emerge de uma "máscara" invisível (*staggering* lento). 
- **Microinterações:** Botão CTA principal possui um varredura de luz (shimmer) a cada 8 segundos. Mouse hover revela um botão sutil de scroll-down.
- **CTA:** `Iniciar minha Análise Facial` → (Leva para a seção do Quiz).
- **Conversão:** Sem fricção de formulários logo de cara. O primeiro passo é autodescoberta.
- **Ética:** O texto não apela para vaidade cega, foca no *entendimento* da beleza.
- **Tech:** Componente `<HeroPremiumVersions />`, Framer Motion (`animate={{ y: 0, opacity: 1 }}`).

## 2. "Você quer melhorar, mas tem medo de ficar artificial?"
- **Objetivo Estratégico:** Nomear o elefante na sala. Criar rapport instantâneo validando o maior medo da mulher moderna.
- **Copy Completa:**
  - *Título:* Você quer melhorar, mas tem medo de perder a sua essência?
  - *Texto:* É o medo mais comum — e o mais justificado — de quem nos procura. O mercado estético nos ensinou a temer agulhas por causa de rostos padronizados e inflados. Nós entendemos você. Aqui, o sucesso não é medido por mudanças drásticas, mas pelos elogios que você recebe de quem não consegue adivinhar o que você fez.
- **Layout & Visual:** Design minimalista extremo. Fundo `ivory` (marfim). Tipografia escura. Muito "white space" (espaçamento negativo) para deixar a mensagem ecoar e respirar na mente.
- **Animações:** Textos entram lentamente. Palavras-chave ("medo", "essência", "inflados") ganham destaque orgânico ao passar o mouse.
- **Microinterações:** Um pequeno cursor ou anel dourado que acompanha o mouse na seção de forma atrasada e amortecida (spring damping).
- **CTA:** Nenhum. Esta seção é apenas para construir confiança profunda.
- **Ética:** Condenação sutil de más práticas sem citar nomes, focando na biologia e não no "eu sou melhor".
- **Tech:** `<FadeIn />` wrapper, tipografia CSS responsiva (`text-balance`).

## 3. "O excesso denuncia. A precisão empodera."
- **Objetivo Estratégico:** Apresentar a "Cura" (o diferencial filosófico da clínica).
- **Copy Completa:**
  - *Título:* O excesso denuncia. A precisão empodera.
  - *Texto:* Mais preenchedor não significa mais juventude. Significa peso. Para repor a sustentação ideal de uma face e iluminar o olhar, precisamos usar a menor quantidade possível, nos pontos de maior alavancamento estruural. Precisamos da arquitetura facial.
- **Layout & Visual:** Seção com divisão 50/50. Uma imagem de extrema qualidade ilustrando "leveza" artística (fios dourados transparentes em um relevo clássico 3D ou um sketch anatômico de Leonardo Da Vinci misturado com fotografia). Fundo muito escuro `stone-900`.
- **Animações:** Revelação da imagem via máscara (*reveal mask*) da esquerda para direita.
- **CTA:** `Conheça a Ciência da Proporção` (Scroll local).
- **Tech:** Imagem SVG ou WebP de alta resolução com `<Image />`.

## 4. Método Proporção Natural
- **Objetivo Estratégico:** Processualizar a expertise. Fazer o intangível virar tangível e provar organização sistêmica.
- **Copy:** (Já implementada no componente `MetodoProporcao` - 01. Análise 360, 02. Planejamento, 03. Execução, 04. Evolução).
- **Visual & Layout:** O Sticky Scroll maravilhoso. A esquerda presa (Fixed Pin) com o SVG matemático da face, e a direita deslizando as 4 etapas.
- **Animações & Motion:** `scroll-driven animation`, SVG `stroke-dashoffset` preenchendo as linhas faciais proporcionalmente ao scroll da pessoa.
- **CTA:** (No final da etapa 4): `Agendar Avaliação de Proporção`.
- **Tech:** Componente criad: `<MetodoProporcao />`. Framer Motion Hooks `useScroll, useTransform`.

## 5. "O que você deseja melhorar?" (Queixas)
- **Objetivo Estratégico:** Virar o foco para a paciente. Autodiagnóstico emocional das queixas.
- **Copy Completa:**
  - *Título:* Toda mudança começa por uma queixa silenciosa.
  - *Textos:* (Falta de Contorno e Derretimento / Rosto Cansado e Olheiras Profundas / Qualidade da Pele, Rugas e Linhas de Expressão / Assimetrias Sutis e Perfil).
- **Layout:** Bento Grid moderno ou cards grandes em carrossel horizontal suave. Ícones minimalistas (uma folha caindo para pele, um compasso para assimetria).
- **Integração Visual:** Componente `<QueixasClinicas />`.
- **Animações:** Bordas dos cards brilham no hover, revelando levemente uma imagem desfocada atrás do fundo translúcido (efeito glass ou frosty).
- **CTA:** (Para o card específico): Ex: `Quero melhorar meu olhar`.
- **Tech:** CSS Grid, Backdrop-filter blur.

## 6. Mapa da Harmonia Facial (Face Tracking Digital)
- **Objetivo Estratégico:** Autoridade suprema. Exibir domínio sobre simetria e harmonia que um paciente jamais viu tão claramente.
- **Copy:**
  - *Título:* A harmonia tem mapa e geografia.
  - *Texto:* Em nossa clínica, enxergamos vetores de jovialidade que o olho comum não percebe.
- **Layout & Visual:** Um modelo feminino 3D prateado ou imagem fotográfica minimalista. Pontos interativos pulsantes (+). Ao clicar, abre um tooltip fino com bordas afiadas detalhando áreas: Têmporas, Ligamentos Retentores, Estrutura Mandibular, Triângulo da Beleza.
- **Animações:** Pontos pulsantes com onda de propulsão. Ao clicar num ponto, todos os outros abaixam a opacidade.
- **CTA:** `Seu Rosto Mapeado. Comece Aqui`.
- **Tech:** Componente interativo React `<MapaHarmoniaFacial />`. Renderização de SVG dinâmico sobre imagem padrão.

## 7. Tratamentos com Indicação Personalizada
- **Objetivo Estratégico:** Explicar o armamento clínico, mas sempre condicionado ao "só se você precisar".
- **Copy:**
  - *Título:* Ferramentas de Alta Performance Clínica
  - *Texto:* O produto certo e a tecnologia de ponta existem apenas para servir ao planejamento adequado.
  - *Cards:* Bioestimuladores de Colágeno (A Poupança da pele), Preenchimento Estrutural (Sustento sem Inflar), Toxina Botulínica (Descanso e Prevenção), Fios e Tecnologias.
- **Microinterações:** Acordeões verticais dinâmicos. Ao abrir uma aba, ela expande apresentando informações enquanto o fundo da seção toda altera sutilmente sua cor-tema dependendo do tratamento.
- **Ética:** Deixa claro que nenhum tratamento isolado faz milagres se a arquitetura geral não estiver preservada.
- **Tech:** Componente `<TratamentosObjetivos />`. 

## 8. Limites e Ética ("O que não fazemos")
- **Objetivo Estratégico:** A técnica da "Recusa". Gerar desejo pelo posicionamento firme da profissional. O que não fazemos define quem somos.
- **Copy:** Conduta e Segurança. A segurança da negativa clínica. "Não fazemos orçamentos sem diagnóstico presencial. Não romantizamos o excesso." (Já contida na arquitetura construída).
- **Visual:** Seção em modo escuro de alto contraste (`bg-stone-900`), tipografia assertiva com ícones vermelhos, âmbar ou stone-gold fracos (`ShieldAlert`, `XCircle`). 
- **Tech:** Componente React estruturado `<LimitesEticos />`.

## 9. A Experiência Mariana Mattos (A Jornada VIP)
- **Objetivo Estratégico:** Valorizar a logística de serviço, provando que o alto padrão está no atendimento.
- **Copy:** 
  - *Pasos:* 1. Conexão Intencional. 2. A Descoberta Tecnológica e Mapeamento 3D. 3. O Ritual da Execução Clínica. 4. A Sala de Esperimento do Resultado.
- **Layout:** Trilho da Esquerda em linha dourada contínua, direita os blocos de texto. Fundo branco pérola/marfim claríssimo. O UMC como "porto seguro".
- **Animação:** `useScroll` pintando a linha de progresso conforme se lê a jornada.
- **Tech:** `<JornadaExperiencia />`.

## 10. "A mãe que cuida, o olhar que vê" (A Autoridade)
- **Objetivo Estratégico:** Fechar a conexão Pessoal (H2H - Human to Human) com Dra. Mariana.
- **Copy:** Título já definido. Textos detalhando a mente por trás da agulha. "Profissional extremamente perfeccionista".
- **Visual:** Retrato sépia, elegante e acolhedor (iluminação tipo Vogue). As palavras chaves flutuantes já estabelecidas. Botão em estilo selo ou "Carimbo de Aprovação".
- **Recomendação Emocional:** A foto deve ter a doutora não como estátua, mas como conselheira; olhando a câmera de forma leve. 
- **Tech:** `<AutoridadeDraMariana />`.

## 11. Resultados que Falam por Si ("Prova Social com Ética e Sigilo")
- **Objetivo Estratégico:** Redução massiva de barreira de desconfiança final.
- **Copy e Visual:** Fotos antes/depois filtradas por "Regiões/Protocolos" se existirem e aprovadas expressamente pela paciente. As fotos devem não mostrar rosto inteiro mas ter uma censura preta em forma de tarja? NÃO. O Luxo usa "Close-ups na área tratada de forma fotográfica" com forte vinheta e luz poética;
- **Ética:** O disclaimer robusto do Conselho deve estar sempre presente indicando que os resultados não são garantidos universalmente.
- **Tech:** Componente `<ProvaSocialResultados />` já construído utilizando Framer `layoutId` e filtragem inteligente de conteúdo.

## 12. Quiz "Análise Facial Inicial" 
- **Objetivo Estratégico:** A macro-ferramenta de captação de LEADS com alto LTV (Lifetime Value). Em vez de "Agende aqui", use "Mapeie seu Rosto Online".
- **Copy:** "Inicie sua jornada hoje. Faça uma rápida simulação e nosso Concierge lhe fará recomendações personalizadas."
- **Layout & Visual:** Formulário multi-step encapsulado num visual similar ao de um "terminal inteligente". Limpíssimo, fundos cinzas claríssimos com glow interior, inputs gigantes que focam automaticamente sem zoom no mobile. 
- **Garantia Conversão:** Somente na última etapa pede-se WhatsApp e Nome, mostrando barra de progresso no topo. 
- **Tech:** Componente `<QuizFacial />`. Formulário com Zod/React-hook-form para validação; Rotaçao e disparo `fetch('/api/webhooks', {...})` + Redirecionamento `wa.me/xxx`.

## 13. FAQ (Dúvidas de Elite)
- **Objetivo Estratégico:** Matar quaisquer dúvidas operacionais (Dói? Quanto Tempo? Como funciona a manutenção? É caro?).
- **Layout:** Acordeão hiper longo, limpo, sem ícones genéricos (apenas o clássico Plus/Minus fino cruzando para abrir/fechar). Fonte serifada grande no hover.
- **Animações:** Expansão Spring de conteúdo com Motion.
- **Tech:** Componente `<FAQPremium />`. Acessibilidade via Aria-expanded.

## 14. CTA Final ("The Grand Closing")
- **Objetivo Estratégico:** Capturar o usuário que ignorou o Quiz e varreu o site inteiro "só olhando".
- **Copy:** 
  - *Título:* "A beleza da sua história não precisa ser uma memória intocável no passado."
  - *Texto:* Permita-se ser olhada por mãos que valorizam a arquitetura, conhecem a biologia celular e defendem proporções naturais até a exaustão.
  - *Pulsos:* "Fale Diretamente com Nosso Concierge e Garanta seu Horário."
- **Layout & Visual:** Escuro e profundo. Total ausência de distração. Apenas o convite direto e um link sólido.
- **Tech:** CSS Animation suave no background escuro (`pulse`); botão magnético dourado. O WhatsApp final do site.

## 15. Contato & Footer Premium
- **Objetivo Estratégico:** Validade legal, localização espacial e "Aterramento" da empresa como instituição.
- **Conteúdo Legal:** Logos CRO, aviso legal de não-promessa, links de Política de Privacidade de Tratamento de Dados de Saúde.
- **Conteúdo de Mapa:** Mapa vetorial super refinado de Uberlândia (Complexo UMC). 
- **Redes Sociais:** Minimalísticas, voltadas ao Instagram com links `target="_blank"`.
- **Tech:** `<Footer />` estilizado, acessibilidade completa.

---

Este Master Plan reflete uma convergência ímpar entre arte digital (Framer, GSAP), performance clínica e conversão orgânica via posicionamento de autoridade, não dependências baseadas em preços promocionais. Ele posiciona Dra. Mariana Mattos no top % tier de seu mercado.
