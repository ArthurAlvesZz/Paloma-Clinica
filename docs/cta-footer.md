# Estratégia de Converão: CTA Final e Footer Premium

## 1. Título final do CTA
Sua beleza não precisa de transformação. Ela precisa de entendimento.

## 2. Subtítulo
O único modo seguro de prevenir o aspecto artificial é com um planejamento milimétrico fundamentado na Proporção Natural.

## 3. CTA Principal
**AGENDAR AVALIAÇÃO COM CONCIERGE**
(Botão com alto contraste, direcionado ao WhatsApp da clínica, microinteração de seta que se desloca no hover).

## 4. CTA Secundário
**REALIZAR ANÁLISE FACIAL INICIAL**
(Botão outline em tom de dourado/stone-400 para aquecimento de leads que ainda não se sentem prontos para a avaliação presencial. Linka suavemente para a seção do Quiz acima).

## 5. Bloco de Endereço
**Complexo UMC - Torre Sul**
Uberlândia, Minas Gerais
*Ambiente projetado para seu conforto e privacidade.*

## 6. Bloco de WhatsApp
**Atendimento VIP**
(34) 90000-0000
contato@dracarolina.com

## 7. Bloco de Instagram
**Bastidores e Ciência**
@dra.carolinachiapinoto
*Acompanhe a lógica por trás de cada naturalidade.*

## 8. Bloco de Horários
**Funcionamento Exclusivo**
Seg a Sex: 09h às 19h
*Atendimentos apenas com horário agendado para garantir sua dedicação integral.*

## 9. Botão “Como chegar”
Abaixo do endereço: **Ver rotas no mapa** (Ou ícone de Waze/Maps)

## 10. Layout Desktop
- **Seção CTA**: Centralizada, hero-like. Imagem de fundo sutil, tipografia gigante serifada para o título, subtítulo centralizado. Dois CTAs elegantes lado a lado (Agendar e Quiz).
- **Seção Footer**: Grid de 4 colunas.
  - Coluna 1: Nome da Dra, Assinatura CRO e Manifesto.
  - Coluna 2: Endereço + Botão de Rota.
  - Coluna 3: WhatsApp + Horários.
  - Coluna 4: Instagram + Links Legais.

## 11. Layout Mobile
- **Seção CTA**: Textos ajustados com hyphens. CTAs empilhados verticalmente (Agendar primeiro, Quiz em outline embaixo).
- **Seção Footer**: Elementos em Stack (1 coluna). Foco no "Como chegar", "WhatsApp" e Instagram agrupados para facilidade de toque.
- Ajustes de `padding-bottom` extra para evitar conflito com barras de navegação dos celulares.

## 12. Imagem de Fundo Recomendada
Imagem da Clínica UMC (sala de atendimento ou lobby escuro premium). Deve ter filtro `grayscale` alto e uma opacidade extremamente baixa (cerca de 10% a 15%) misturada a um fundo negro ou `bg-stone-950`. Isso gera textura elegante sem brigar com as letras brancas/douradas.

## 13. Contraste Ideal
Fundo principal: `stone-950`
Textos de título: `#FFFFFF` 
Tipografia secundária / Body: `stone-400`
Acentos textuais e bordas de destaque: `stone-gold`
Isto cria um luxo intimista.

## 14. Animações
Surgimento tipo *reveal* de baixo para cima nas linhas de texto do CTA (usando `motion/react`).
O botão principal tem sombra suave que expande (`hover:shadow-2xl hover:-translate-y-1`).
As colunas do Footer sobem uma a uma em efeito "Stagger".

## 15. Microcopy (Segurança/Autoridade)
"Este site é estritamente informativo e não substitui a avaliação presencial. Cada paciente possui planejamento individualizado conforme normas do Conselho Regional de Odontologia."

## 16. Como conectar com quiz e WhatsApp direto
O Quiz (Análise Facial Inicial) fica posicionado imediatamente ANTES do Footer.
O CTA Principal joga *direto* para a agenda do WhatsApp usando um link `wa.me` com mensagem pré-populada ("Olá, gostaria de agendar uma avaliação presencial no UMC...").
O CTA Secundário desce a tela com *smooth scroll* de volta ao módulo do Quiz ("Não tem certeza ainda? Inicie pela Análise Digital"). Assim dividimos Hot Leads (avaliação presencial imediata) de Warm Leads (aquecimento via Análise).

## 17. O que remover do footer atual
- Remover os três blocos redundantes atuais ("Onde Estamos", "Atendimento VIP", "Bastidores") que constavam direto no body da `page.tsx` sob a forma estranha de colunas presas soltas antes do `<Footer/>`.
- O Footer atual repetia as infos do body. É preciso unificar num grande módulo `CTAFooter`.

## 18. O que manter
- Logo / Nome "Mariana Mattos".
- Aviso ético CRO e copyrights 100% legíveis no fundo da página.
- Filosofia resumida ("Harmonização facial com Proporção Natural").
