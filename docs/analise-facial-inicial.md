# Estratégia de Mapeamento: Análise Facial Inicial

## 1. Copy da tela de abertura
**Título:** Análise Facial Inicial
**Descrição:** "Antes de sugerirmos qualquer tratamento, precisamos entender a sua visão sobre o seu rosto. Desenvolvemos esta ferramenta para alinhar seus desejos reais aos limites éticos e anatômicos da Harmonização Facial. Preencha e ajude a nossa equipe a preparar o melhor caminho."

## 2. Perguntas e Alternativas
**Q1: O que mais te incomoda hoje ao se olhar no espelho?**
- Olhar pesado, olheiras fundas e aspecto de cansaço constante.
- Perda de firmeza, rosto parecendo "derreter" ou perder o contorno jovem.
- Linhas de expressão, vincos, rugas ou textura da pele sem brilho.
- Fina espessura, falta de desenho ou hidratação nos lábios.

**Q2: Qual resultado você deseja alcançar?**
- Repor o volume facial perdido e recuperar totalmente os contornos jovens.
- Tratar rugas e marcas para voltar a ter fisionomia descansada e leve.
- Trazer simetria, luz e refinar um pouco mais a minha beleza de forma sutil.
- Regenerar a derme e tratar apenas flacidez sem alterar os formatos do meu rosto.

**Q3: Qual o seu maior medo ao pensar em procedimentos?**
- Modificar meus traços e não reconhecer a mim mesma(o).
- Rosto artificial, exagerado (efeito "bico de pato" ou "rosto inflado").
- Sentir muita dor ou ter um pós-operatório muito longo.
- O resultado durar muito pouco pelo valor que vou investir.

**Q4: Você já realizou algum procedimento estético injetável?**
- Nunca fiz e estou pesquisando para iniciar com muita cautela.
- Faço sempre aplicações de toxina botulínica e quero ir além.
- Já fiz alguns preenchimentos e busco algo superior ou reparador agora.
- Sim, e tive uma experiência ruim que necessito corrigir.

**Q5: Em quanto tempo você deseja agendar sua avaliação presencial?**
- O mais rápido possível, estou decidida(o) e pronta(o).
- Nos próximos 3 meses, estou começando a me organizar.
- Ainda esse semestre, quero pesquisar um pouco mais sobre os métodos.
- Estou buscando um atendimento específico focado no curto prazo para um evento.

## 3. Lógica de Segmentação
A lógica define 4 perfis, com ênfase focada em ser "não diagnóstica" e direcionar o tratamento para 4 linhas diferentes da Dra. Mariana: Estruturação, Regeneração, Mímica e Refinamento. 

## 4. Resultado final seguro
"Obrigada por confiar em nossa Análise Facial Inicial, **[Nome]**. 
De acordo com os seus relatos sobre seus maiores desejos e medos estéticos, notamos uma forte inclinação para o protocolo de **[Perfil Determinado]**.

Porém, nenhuma leitura digital substitui a visão médica. Clique abaixo para enviar agora o seu pré-perfil diretamente ao nosso time VIP de concierge por WhatsApp. Avaliaremos com carinho a possibilidade de uma consulta de visagismo com nossa equipe na clínica UMC."

## 5. Mensagem pronta para WhatsApp
"Olá! Acabei de completar a Análise Facial Inicial no site da clínica. Meu nome é **[Nome]** e de acordo com o site, meu foco atual é mais indicado para **[Perfil Determinado]**. Podemos agendar uma avaliação presencial com a Dra. Mariana para investigar meu caso?"

## 6. Campos salvos no banco (Futuro CRM)
`name`, `phone`, `responses` (array de options), `inferredProfile`, `timestamp`, `consentTOS`.

## 7. Fluxo de Telas
1. Bem-vindo (Botão iniciar)
2. Passos 1 a 5 (Opções radio single-click)
3. Tela Intermediária para Captura (Nome + WhatsApp + Opt-in LGPD)
4. Tela Final (Apresenta Perfil Deduzido Sem Prometer + Botão WhatsApp)

## 8. Layout Visual e 9. Animações
Sempre fundo super minimalista `bg-stone-50` a `bg-white`. `AnimatePresence` do framer-motion deve fazer um slide lateral entre as perguntas. Transições elegantes.

## 10. Microcopy de segurança
"Nenhum diagnóstico via web anula, subestima ou substitui o plano de proporção natural presencial estruturado através de exames ou fotos frontais por nosso Corpo Clínico (CRO MG 47600)."

## 11. Componentes sugeridos
Componente único (`QuizFacial.tsx`) que intercala states.

## 12. Como organizar WhatsApp vs. Quiz
O botão central da navegação ("Agendar Consulta") joga direto pro WhatsApp para pacientes prontas (Hot Leads). Já o Quiz (Warm leads) fica posicionado como um passo logo após visualizar alguns Resultados (Antes/Depois) e antes do final da página de Contato, focando em curiosidade passiva que aquece a conversão.
