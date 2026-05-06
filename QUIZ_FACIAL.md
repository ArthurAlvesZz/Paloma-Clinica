# Quiz de Autopercepção Facial Premium

Este documento detalha a estrutura do funil interativo ("Quiz") para qualificação de leads, operando sob as diretrizes éticas e de comunicação premium da clínica Dra. Mariana Mattos.

## 1. Nome do Quiz
**"Descubra o Seu Momento: Guia de Autopercepção Facial"**
(Foge da palavra "Avaliação" para o clique inicial, tornando a experiência focada na jornada pessoal da paciente).

## 2. Texto de Abertura
"A verdadeira harmonização começa antes da cadeira clínica, quando você reconhece o que reflete no seu espelho. Mais importante do que identificar procedimentos, precisamos focar em como você se sente. Responda a 3 perguntas rápidas e descubra o seu perfil clínico preliminar."

## 3 e 4. Perguntas e Alternativas

**Pergunta 1: Quando você se olha no espelho ao final de um dia longo, qual é a sensação que mais te incomoda?**
*   [A] "Meu rosto parece contraído, com marcas fortes de expressão, como se eu estivesse sempre brava ou preocupada."
*   [B] "Sinto uma sensação de peso. A pele parece ter menos sustentação do que antigamente, 'cedendo' para baixo."
*   [C] "Meu olhar está sempre muito fundo. Tenho a impressão constante de que dormi mal."
*   [D] "Acho minha pele sem viço e opaca. Falta brilho natural e a textura parece muito irregular ou marcada."

**Pergunta 2: Ao ver uma foto recente sua ou ao abrir a câmera do celular, qual região você costuma editar (ou desejar editar) com filtros?**
*   [A] A região da testa e ao redor dos olhos (pé de galinha).
*   [B] O contorno do rosto, para disfarçar o 'bigode chinês' ou a perda de definição da mandíbula.
*   [C] Diretamente sob os olhos (olheiras) ou no meio das maçãs do rosto para devolver um ar de saúde.
*   [D] Aplico filtros sobre toda a pele para deixá-la mais lisa, sedosa e com brilho de pele hidratada.

**Pergunta 3: Se fosse possível focar em apenas UM objetivo hoje, qual seria a sua prioridade?**
*   [A] Prevenir que as linhas dinâmicas virem rugas estáticas e fundas.
*   [B] Tratar a flacidez e recuperar a firmeza e os contornos que o tempo levou.
*   [C] Devolver estrutura a pontos específicos para tirar a aparência de fadiga severa.
*   [D] Melhorar a qualidade intrínseca da pele: maciez, hidratação profunda e poros mais fechados.

## 5. Lógica de Segmentação Clínica Indireta
As respostas são pontuadas internamente por eixos invisíveis:
*   **Maioria A (Mímica e Dinâmica):** Necessidade de controle muscular profilático e terapêutico (Indicação indireta para Toxina Botulínica).
*   **Maioria B (Flacidez e Gravidade):** Necessidade de fundação, produção de colágeno e sustentação (Indicação indireta para Bioestimuladores/Fios).
*   **Maioria C (Perda de Coxins Gordurosos/Estrutura):** Necessidade de reposição volumétrica e estrutural (Indicação indireta para Preenchedores).
*   **Maioria D (Qualidade Dérmica):** Necessidade de tratamento cutâneo hidratante e reestruturador superficial (Indicação indireta para Skinboosters/Peelings).

## 6. Resultado Genérico Seguro (O "Diagnóstico de Acolhimento")
*Nunca sentencie "Você precisa de X".*

**Resultado Maioria B (Exemplo estrutural de flacidez):**
> "Percebemos que sua principal queixa tem origem na perda de sustentação natural da pele — o que é um processo absoluto e natural de todos nós a partir dos 25 anos. Quando o rosto começa a dar sinais de 'derretimento', intervenções pontuais geralmente não entregam elegância.
>
> Em casos como este, o Método da Dra. Mariana foca em recuperar a ancoragem através do estímulo poderoso de colágeno no seu próprio organismo, restaurando formas gradualmente. É assim que garantimos um efeito rejuvenescedor sem que ninguém note um procedimento artificial.
> 
> Esta é apenas uma direção. A clínica de excelência exige avaliação tátil. Compartilhe seu incômodo inicial com nossa concierge."

## 7. Mensagens de WhatsApp Automáticas
Ao clicar no botão "Liberar meu contato com a Concierge" após o resultado, o link API do Whatsapp será preenchido assim:

*"Olá, equipe Dra. Mariana! Acabei de finalizar o Guia da Autopercepção no site. O meu resultado aponta que estou buscando lidar melhor com a minha [preocupação: flacidez facial / aspecto de cansaço / marcas de expressão]. Gostaria de entender os próximos passos para agendar minha avaliação no UMC!"*

## 8. Campos de Captura (Fricção Baixa)
Antes de revelar o resultado final (Gate de Qualificação):
*   **Nome Completo:** (Ex: "Como prefere ser chamada?")
*   **WhatsApp / Celular:** (Para envio do dossiê pelo time comercial e contato imediato)
*   **Checkbox:** "Concordo em receber um contato via WhatsApp da concierge com direcionamentos exclusivos para o meu perfil."

## 9. Como salvar no Painel Admin (Técnico)
*   **Arquitetura Base:** Cloud Firestore (via setup Firebase já configurado).
*   **Collection:** `quiz_leads`.
*   **Document Schema:** `id`, `name`, `phone`, `answers: ["B", "B", "C"]`, `inferredProfile: 'Flacidez'`, `timestamp`, `status: 'novo'`.
*   **Painel Administrativo:** Uma página oculta no app (ex: `/admin/leads`) acessível apenas pelos administradores da clínica (protegida via Firebase Auth), que lista os leads em formato visual Kanban ou Tabela, permitindo atualização de status (`novo`, `contatado`, `agendado`, `descartado`).

## 10. Como integrar com seu CRM da Clínica Automotizada
*   O Next.js da aplicação possui App Router para APIs (`/api/webhooks/quiz`).
*   Ao submeter o form, além de instanciar gravação nativa no Firestore, disparamos um JSON de formato `POST` para ferramentas de automação conectadas à clínica.
*   Pode ser via **Make**, **n8n** ou **Zapier**.
*   Esses robôs irão puxar o evento "Novo Lead do Quiz" e automaticamente:
    1. Criar um "Card de Paciente" no funil do *Pipedrive*, *RD Station* ou sistema próprio odontológico (ex: Dental Office/Clinicorp).
    2. Enviar um *Push Notification* à recepcionista ou à concierge no celular com "Novo Lead Qualificado pelo Quiz".
