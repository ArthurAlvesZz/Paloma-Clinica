# Estratégia da Seção: Antes e Depois Premium

## 1. Título da seção
Resultados que respeitam sua identidade

## 2. Subtítulo
Casos Clínicos

## 3. Copy de abertura
A verdadeira excelência estética é invisível aos olhos destreinados. Nosso objetivo não é transformar você em outra pessoa, mas resgatar a sua melhor versão. Arraste as imagens abaixo para entender como a técnica aliada ao planejamento devolve anatomia e proporção com naturalidade.

## 4. Layout Desktop
- **Estrutura:** Grid assimétrico. Coluna esquerda ocupando 60% com a imagem interativa (grande, imponente). Coluna direita com 40% com a navegação em categorias, descrição do procedimento e o CTA.
- **Interação Desktop:** Hover para revelar. Basta passar o mouse sobre a imagem grande para mover a barra divisória suavemente. Sem necessidade de clicar e arrastar no desktop.

## 5. Layout Mobile
- **Estrutura:** Stack vertical. Filtros horizontais roláveis (scroll snap). Imagem em destaque central com proporção 4:5 (mais alta que larga para preencher a tela). Descrição logo abaixo.
- **Interação Mobile:** Touch para revelar (Swipe/Drag). O usuário desliza o dedo horizontalmente sobre a imagem.

## 6. Como funciona o Slider
O slider consiste em duas imagens empilhadas usando `clip-path` para exibir a camada do topo (Antes) dinamicamente sobre o fundo (Depois). A posição é atualizada através de eventos de interação em uma variável de estado (ou via `useMotionValue` para performance extrema). 

## 7. Estilo do handle/barra
- Linha `1px` branca super discreta com opacidade sutil.
- Halo/Glow translúcido por trás da linha simulando um "laser" cirúrgico suave (leve tom quente/dourado).
- Botão central redondo mínimo (`backdrop-blur`) contendo duas setas minúsculas (esquerda/direita) em branco.

## 8. Animações
- Revelação das fotos com transição cruzada de fade (`Opacity`) e sutil deszoom (`Scale` de 1.05 para 1).
- O handle tem um 'lag/spring' minúsculo quando arrastado usando Framer Motion para dar peso.
- Labels deslizam de fora (Fade + TranslateY) no `hover`.

## 9. Microinterações
- Hover nos filtros: Botão recebe contorno ou glow minimalista.
- Hover na imagem: Surge as tags "Antes" num canto e "Depois" no outro, contidas num pill translúcido.

## 10. Estrutura dos cards de caso
Apesar de não estarmos exibindo "cards" de vários casos simultaneamente (já que atrai muita confusão visual), usamos a navegação por *Pills* categoria e mostramos *apenas um caso por vez*. Isso eleva a exclusividade e foco (museu vs. supermercado).

## 11. Aviso ético recomendado
"As imagens ilustram capacidades técnicas baseadas em casos clínicos reais e não representam promessas ou garantias de resultados. Cada paciente possui anatomia, capacidade de cicatrização e respostas biológicas exclusivas."

## 12. CTA Principal
Agendar Minha Análise Facial

## 13. CTA Secundário
Entender o Método (apontando para a seção Método)

## 14. Como evitar visual apelativo
- Nunca usar fotos com sangramento, marcações pré-cirúrgicas pesadas ou fundo caseiro de banheiro. 
- Fotos sempre posadas no mesmo ângulo, luz e fundo neutro (Preto/Cinza ou bege clínico). 
- Trocar o texto "Clique aqui e tenha esse lábio" por "Exemplo de reestruturação do contorno".
- Focar no *termo técnico suave* em vez de adjetivos milagrosos.

## 15. Sugestão técnica (Next.js/Framer Motion)
`onMouseMove` no container desktop altera um estado `position`. No mobile, usamos `onTouchStart`/`onTouchMove` do React. A imagem de cima (Antes) usa style: `{ clipPath: \`polygon(0 0, \${position}% 0, \${position}% 100%, 0 100%)\` }`. Labels de Antes/Depois ficam estagnados nos cantos superiores esquerdo e direito, condicionados à presença do hover. O layout usa Tailwind CSS.

## 16. Estrutura de dados
```js
interface Case {
   id: string;
   categoria: string;
   titulo: string;
   descricao: string;
   antesUrl: string;
   depoisUrl: string;
}
```

## 17. Regras para publicação de imagens
- Consentimento informado (TCLE) e termo de uso de imagem assinados fisicamente ou digitalmente pela paciente, em que detalha redes sociais e website.
- Seguir as resoluções vigentes do CFO (Conselho Federal de Odontologia), sem configurar sensacionalismo, oferecimento de serviços em formato de "feira/promoção" nem caracterizar autopromoção além da constatação técnica.
