# Relatório Analítico de UX, Conversão e Direção Criativa
**Documento restrito:** Análise Frame a Frame (Simulação de fluxo de navegação)
**Projeto:** Dra. Mariana Mattos – Home Premium

---

## 1. Análise frame por frame (Fluxo de Navegação)

| Tempo (Aprox.) | Seção Visível | O que aparece na tela | Função Estratégica | Pontos Fortes | Problemas Percebidos | Risco | Alteração Recomendada | Prioridade |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **0:00 - 0:08** | Hero Cinematográfico | Título principal, background imersivo, botão "Iniciar Minha Análise". | Impacto visual, filtro de público (luxo). | Tipografia e paleta impecáveis. | Ausência de validação imediata do medo do paciente. O Hero atual pula direto para ação. | Baixo | Adicionar seção de quebra de objeção moral ("Medo do artificial") logo na sequência. | Alta |
| **0:09 - 0:15** | Queixas Clínicas | Título "Toda mudança nasce...", lista de dores (rosto cansado, flacidez). | Autodiagnóstico e identificação. | Lista dores reais, linguajar focado no paciente. | Fica muito solto antes de explicar o método. A paciente vê a dor, mas não vê a solução conectada diretamente de forma clínica. | Médio | Fundir as Dores (Queixas) com as Soluções (Tratamentos) numa seção única de "Prescrição". | Alta |
| **0:16 - 0:22** | Mapa da Harmonia Facial | Rosto com hotspots clicáveis (ou interativos) mostrando avaliação. | Demonstração tangível de tecnologia e método clínico. | Imagem sofisticada, muito atrelada ao posicionamento "sem agulha primeiro". | Pode estar aparecendo muito cedo, antes do paciente entender os passos do método. | Baixo | Reposicionar para *depois* do Método. | Média |
| **0:23 - 0:35** | Método Proporção Natural | SVG tracking (desenho do rosto) e sticky scroll com as 4 etapas. | Processualizar a expertise (matemática da beleza). | Interação *sticky* é premium do mercado. Prende muito bem a atenção no desktop. | Textos ainda longos no mobile; o SVG pode sumir da compreensão se quebrar a tela. | Baixo | Mapeamento no SVG deve sincronizar melhor as fases. | Alta |
| **0:36 - 0:42** | Soluções de Alta Performance (Tratamentos) | Grid de indicações (Toxina, Bioestimuladores, Preenchimentos). | Apresentar ferramentas após diagnosticar a dor. | Textos elegantes, não prometem litragem, apenas resultados. | Repete a lógica das "Queixas". Há sobreposição latente de blocos. | Alto | Remover e criar "Queixas Tratadas" com sanfona/tabs. | Alta |
| **0:43 - 0:48** | Limites Éticos (O que não fazemos) | Condutas ("Orçamentos sem avaliação", "Promessas ilusórias"). | Transparência, autoridade pela negativa. | Posicionamento forte e ousado, afasta cliente ruim. | Cansaço de leitura. É uma grade a mais. | Alto | Enxugar para 4 pontos essenciais (Manifesto) ou incorporar no FAQ. | Média |
| **0:49 - 0:56** | Jornada Mariana Mattos | 5 etapas emocionais do atendimento no consultório UMC. | Valorização da "hotelaria clínica" e do toque VIP. | Quebra o gelo, passa de ciência para relacionamento. | O escopo se choca muito com as "4 etapas do Método". O cérebro confunde o que é Método vs Jornada. | Alto | Diferenciar a Jornada de forma 100% visual (ex: fotos do ambiente) pra não focar em texto de passos. | Alta |
| **0:57 - 1:04** | A Autoria (Dra. Mariana) | Foto dela, CRO, especializações e quote. | Prova de autoridade por trás da marca (H2H). | Muito segura, texto impecável. | Se a foto for dura, quebra a essência do "acolhimento". | Baixo | Garantir que o hover na foto seja minimalista. | Alta |
| **1:05 - 1:12** | Resultados Interativos (Antes/Depois) | Slider de Imagem interativa. | Prova social irrefutável com responsabilidade. | Componente fantástico. UX world-class. Slider de arraste transmite luxo. | Precisa apenas de margens mais folgadas para respirar. | Baixo | Nenhuma, apenas ajustes finos de sombra. | Baixa |
| **1:13 - 1:20** | Quiz Facial (Mapeamento) | Formulário interativo de finalização de jornada. | Capturar o lead altamente qualificado. | Título "Mapeamento" elimina o ranço de "Formulário de Contato". | A página está ficando longa, pode ser que 30% nunca chegue aqui. | Alto | Inserir âncoras (micro-CTAs) lá em cima que "descem" direto para cá. | Alta |
| **1:21 - 1:26** | FAQ Premium | Acordeões de dúvidas gerais. | Controle de ansiedade (objeções). | Simples e efetivo. | - | Baixo | - | Baixa |

---

## 2. Diagnóstico Geral da Home

*   **Narrativa:** A história é excelente, mas o fluxo de leitura atual está oscilante (promessa > dor vazia > mapa > método > curas > filosofia). Precisa ser uma ladeira escorregadia linear: Promessa > Medo da Paciente > Método Curativo > Casos Práticos > Exame Inicial.
*   **Hierarquia e Ritmo de Scroll:** Há o risco de **fadiga de scroll** a partir da seção "Limites Éticos". A página tem muitas "caixas de texto divididas em grids" em sequência (Tratamentos -> Limites -> Jornada), o que cria "parede de texto" inconsciente.
*   **Conversão:** Dois caminhos estão competindo (WhatsApp vago e Análise Facial). O ideal é unificar para a "Análise" ser o grande filtro.
*   **Confiança e Sofisticação:** Altos. O tom está na medida certa do luxo silencioso.

---

## 3. Seções Que Devem Ser Mantidas
1.  **Hero Cinematográfico:** Dá o tom perfeitamente.
2.  **Método Proporção Natural:** A peça central do MVP do site, com animações ricas em aderência visual.
3.  **Resultados (Antes / Depois):** Gatilho de conversão absoluto.
4.  **Mapa da Harmonia Facial:** Provê ciência tátil que impressiona e prova alto padrão técnico.
5.  **A Mente por trás da técnica:** Sem o rosto de Mariana Mattos validando, o método não tem lastro.
6.  **Mapeamento/Quiz:** Ponto central de conversão no lugar de agendamentos comuns.

---

## 4. Seções a Serem Fundidas

**A. Queixas Clínicas + Tratamentos**
*   *Problema:* Hoje o site lista a dor (rosto cansado) e rola meia página antes de listar o que resolve (Toxina). O paciente desconecta a dor da solução.
*   *Nova Seção:* "**O Encontro das Suas Soluções**". Tabs ou Accordions interativos onde a paciente clica na dor ("Sinto flacidez e perda de contorno") e o cartão expande ou altera a imagem mostrando a solução ("Ancoramos a pele recriando o banco de colágeno sem cirurgia").

**B. Limites Éticos (Manifesto) + O Medo do Artificial (Hero-adjacent)**
*   *Problema:* Limites éticos lá embaixo perde o poder de converter. O medo das mulheres de ficar artificial deve ser abordado *imediatamente* após o Hero.
*   *Nova Seção:* "**Beleza Natural Não é Acaso, é Precisão Matemática**" (Tratando o medo inicial através das negativas fortes da Dra: não inflam, não padronizam).

**C. Método Proporção Natural + Jornada**
*   *Problema:* Listar Passos 1-4 no Método, e logo depois Listar Passos 1-5 na Jornada, cria ruído de memória. O paciente não sabe qual processo é qual.
*   *Solução:* Manter "O Método" focado na técnica biológica. A "Jornada" vira um componente estritamente visual (Carrossel ou Grid de fotos da clínica - "Da recepção ao acompanhamento VIP"), sem passos 1-2-3-4. Apenas um tour de hotelaria clínica de luxo.

---

## 5. Seções Que Devem Ser Removidas ou Encurtadas
*   A seção estrita de **"Limites Éticos"** (a grade de blocos) deve ser esvaziada e fragmentada (Ex: A política de "não damos orçamentos" vai para o FAQ; O "Rosto Inflado" vai para "Medo do Artificial").

---

## 6. Arquitetura Ideal de CTAs
1.  **Hero:** `Mapear meu Rosto` (Âncora para Seção Quiz).
2.  **Após Seção Soluções:** `Agendar Avaliação de Proporção` (Âncora para Seção Quiz).
3.  **No Antes/Depois:** `Desejo Resultados Similares` (Âncora para Quiz).
4.  **Finalização do Quiz:** Gera o lead + `Avançar para WhatsApp VIP`.
*Eliminaçao de ruído:* Reduzir os botões avulsos de "Fale Conosco" quebrados no meio. O site é a montagem do diagnóstico preparatório. Tudo leva à mesma "Consultoria Triage".

---

## 7. Recomendações Visuais
*   **Hero:** Garantir desfoque ou sombra linear (*gradient overlay*) agressiva na parte de baixo do vídeo para as fontes serifadas jamais perderem leitura em mobile.
*   **Cards de Dores/Tratamentos:** Substituir o Grid por um modelo "Abas Verticais" ou "Bento Box minimalista" com imagens ricas associadas a cada dor para não virar mais "texto sobre fundo liso".
*   **Antes/Depois:** Handle (divisor) o mais delicado o possível (já previsto pelo componente criado!).

---

## 8. Recomendações de Animação
| Seção | Tecnologia | Intensidade | Descrição / Mobile |
| :------- | :----------- | :---------- | :----------------- |
| Hero | Framer Motion | Suave | `staggerChildren` no título, revelando devagar. |
| Mapa Harmonia | SVG / CSS | Alta | *Pulse rings* no mapa. Tocar neles revela *tooltip* elegantemente desenhado no Next.js (Framer `<AnimatePresence>`). |
| Método Proporção| GSAP ScrollTrigger (Ou Framer) | Moderada | Pin do SVG à esquerda; scroll esmaece e acende as fases focais no desktop. No mobile, trocar por acordeão ou carrossel se quebrar excesso de layout. |
| Antes/Depois | CSS Touch Events | Fluida | `touch-action: none` é vital para o Slider não travar o scroll de tela no iOS. |

---

## 9. Ordem Final Recomendada da Home (Fluxo Convertor de Luxo)

1.  **Hero Cinematográfico** (Entrada Premium)
2.  **Manifesto: O Medo do Artificial** ("Você tem medo de perder a essência. Nós não inflamos faces.")
3.  **Método Proporção Natural** (O "Como" funciona a arquitetura biológica)
4.  **Doenças e Soluções (Bento Box)** ("Sua Queixa vs Nossa Técnica", sem jargões como "Litragem")
5.  **Mapa da Harmonia Facial** (Interação de profunda Autoridade)
6.  **A Experiência Clínica Mariana Mattos** (Tour visual rico)
7.  **A Autoria (Dra. Mariana)** (Rosto da liderança)
8.  **Resultados Reveladores** (Antes/Depois Slider)
9.  **Quiz Analítico (Mapeamento)** (O Catcher do Funil)
10. **FAQ Premium & Footer**

---

## 10. Lista Final de Tarefas para Desenvolvimento

1.  **Tarefa 1:** Refatorar `<page.tsx>` reordenando os componentes para o Fluxo Convertor de Luxo. (Priority: Alta) - *Impacto:* Coesão Narrativa Imediata.
2.  **Tarefa 2:** Criar o componente fundido de `<ManifestoNaturalidade />` (Priority: Alta) - *Impacto:* Reduz objections (Overfilled) ainda na primeira rolagem de página.
3.  **Tarefa 3:** Integrar e remover componentes substituídos (TratamentosObjetivos e Queixas) por uma versão única `<QueixasSolucoes />` (Priority: Média) - *Impacto:* Menos fadiga de tela.
4.  **Tarefa 4:** Ajustar ancoragem de CTAs de todo o site apontando via `#id` ou *Refs* na direção do componente do Quiz (`<QuizFacial />`) para guiar todo tráfego a um só filtro de avaliação. (Priority: Alta).
5.  **Tarefa 5:** Ajustar estilo da Experiência Clínica (JornadaExperiencia) para virar imagem dominada (Tour Visual) não um workflow com passos para não concorrer com Método. (Priority: Múltipla / Baixa).
