# Arquitetura Técnica - Site Dra. Mariana Mattos

Esta arquitetura prescreve a estrutura técnica completa para um aplicativo web de alta performance, projetado com a stack solicitada, visando segurança, manutenibilidade e alto potencial de conversão para procedimentos de alto ticket.

## Stack Tecnológica

- **Frontend:** Next.js (App Router), React 19, TypeScript
- **Estilização:** Tailwind CSS (v4), shadcn/ui
- **Animações:** Framer Motion (`motion/react`)
- **Backend / Middleware:** Next.js API Routes e Server Actions
- **Banco de Dados:** PostgreSQL (gerenciado via Prisma ORM)
- **Armazenamento de Mídia:** Cloudinary ou AWS S3 (Otimização dinâmica de imagens de antes/depois)
- **Analytics & Marketing:** Google Analytics (GA4), Meta Pixel (via GTM ou Next.js Third Party)

---

## 1. Estrutura de Pastas (Next.js 15+)

```text
/
├── app/
│   ├── (public)/                 # Rotas acessíveis ao público (Grupo de rotas)
│   │   ├── tratamentos/
│   │   │   └── [slug]/page.tsx   # Páginas dinâmicas focadas em SEO por procedimento
│   │   ├── blog/
│   │   │   └── [slug]/page.tsx   # Artigos para SEO Estratégico Local
│   │   ├── layout.tsx            # Layout Global (Navbar, Footer, Providers)
│   │   └── page.tsx              # Landing Page de Alta Conversão
│   ├── admin/                    # Rotas Privadas / Painel Admin
│   │   ├── dashboard/page.tsx    # Métricas gerais e funil
│   │   ├── leads/page.tsx        # CRM para Concierge (Quiz e Contato)
│   │   ├── portfólio/page.tsx    # Upload seguro de Casos Clínicos
│   │   └── layout.tsx            # Layout Fechado com Autenticação
│   ├── api/                      # Webhooks e Integrações (ex: Webhooks CRM externo)
│   └── globals.css               # Estilos Globais (Tailwind Base)
├── components/
│   ├── ui/                       # Componentes modulares do shadcn/ui
│   ├── layout/                   # Estruturas principais (Header, Footer estritos)
│   └── shared/                   # Padrões reutilizáveis (FadeIn, QuizFacial, Slider)
├── lib/
│   ├── db.ts                     # Instância Singleton do Prisma Client
│   ├── utils.ts                  # Helpers de classes (`cn`) e utilitários
│   └── whatsapp.ts               # Funil de parametrização dinâmica de WhatsApp
├── prisma/
│   └── schema.prisma             # Definição e Modelagem do Banco de Dados Relacional
└── public/                       # Assets fixos e manifestos
```

## 2. Rotas e Fluxo de Navegação

- `/` - Home (Ponto central e redirecionamento de campanhas gerais).
- `/tratamentos/[slug]` - Rederização SSG para rotas como `/tratamentos/fios-de-sustentacao`, maximizando tempo de resposta.
- `/blog/[slug]` - Artigos estruturados para captura de palavras chave (ex: "botox preventivo em uberlândia").
- `/quiz` - Rota standalone (caso o trafego pago dispense o funil completo e foque apenas no diagnóstico).
- `/admin/*` - Proteção completa via middleware, com rotas exclusivas para gestão e triagem da Concierge.

## 3. Componentes Principais e UI

- **Quiz Facial State Machine:** Um componente React robusto usando `useState` e framer motion `AnimatePresence` para fluidez, retendo respostas e convertendo a prop do funil em objeto antes de enviar ao Server.
- **Comparador Before/After:** Utilização de componentes com manipulador de slide de arraste para analisar fotos macrofotográficas.
- **shadcn/ui Toolkit:**
  - `Button`, `Input`, `Label`: Controles padrão limpos e refinados.
  - `Toast` / `Sonner`: Notificações imperceptíveis e luxuosas no canto inferior esquerdo para feedback.
  - `Accordion`: FAQ semântico amigável ao Google (estruturado paralelamente em JSON-LD).
  - `Dialog`: Para termos médicos longos ou aprovações de imagens gráficas sensíveis.

## 4. Modelagem do Banco de Dados (Prisma Schema - PostgreSQL)

```prisma
// This is your Prisma schema file

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String   // Hashed via bcrypt
  role      Role     @default(CONCIERGE)
  createdAt DateTime @default(now())
}

model Lead {
  id             String     @id @default(uuid())
  name           String
  phone          String
  source         String     // ex: "QUIZ", "WHATSAPP_BTN", "INSTAGRAM_BIO"
  inferredTarget String?    // Insight capturado no Quiz, ex: "FLACIDEZ"
  rawAnswers     Json?      // Respostas em JSON bruto para Analytics do profissional
  status         LeadStatus @default(NOVO)
  consentLGPD    Boolean    @default(true)
  createdAt      DateTime   @default(now())
  updatedAt      DateTime   @updatedAt
}

model Article {
  id          String   @id @default(uuid())
  title       String
  slug        String   @unique
  content     String
  published   Boolean  @default(false)
  metaTags    Json?
  createdAt   DateTime @default(now())
}

model Portfolio {
  id          String   @id @default(uuid())
  title       String
  imageUrl    String
  beforeImage String?  // Opcional para mostrar evoulção
  category    String   // Ex: 'BOTOX', 'FIOS'
  isPrivate   Boolean  @default(true) // Regra do CRO: Apenas exibição em consultório
}

enum Role { ADMIN, CONCIERGE }
enum LeadStatus { NOVO, EM_ATENDIMENTO, AGENDADO, DESCARTADO, CONVERTIDO }
```

## 5. Entidades do Painel Admin

A construção administrativa usa Server Actions seguras:

- **Lead CRM:** Painel Kanban para a concierge arrastar contatos. Integra API nativa para abrir aba do Whatsapp Web apontando pro cliente direto da dashboard.
- **Galerias Clínicas Restritas:** Base de fotos alimentada online no Cloudinary via API Routes que o admin sobe, sendo flagged como `isPrivate: true` para conformidade médica (disponíveis apenas dentro de área logada num iPad para mostrar presencialmente aos pacientes).
- **Motor de Artigos (Blog):** Editor Markdown/Rich Text gerando conteúdo SSR para tráfego orgânico focado em Minas Gerais.

## 6. Fluxo do Quiz (Aplicações em Funil)

1.  **Iteração Client-Side:** Paciente clica nas alternativas (Framer Motion garante troca de telas sem reloading).
2.  **Validação Final Zod:** Quando solicita o nome e WhatsApp, biblioteca Zod higieniza o input.
3.  **Transit:** Next.js Server Action invoca Prisma Client para persitência (`await db.lead.create(...)`).
4.  **Resolução:** Interface libera o feedback provisório para a paciente.
5.  **Automação Secundária:** Webhook assíncrono envia PUSH ao telefone da Concierge: _"Lead VIP gerado. Objetivo clínico aparente: Flacidez."_

## 7. Fluxo de Contato por WhatsApp Avançado

Não utilizamos tags html secas `href="wa.me..."`.
Isolamos em uma rota da API `/api/contact?source=footer` ou Server Action que:

1. Faz o log do clique como "Lead de Contato Direto" no DB com status Ocioso.
2. Dispara evento customizado ao Meta Pixel (Evento `Contact`).
3. Dispara evento ao Google Analytics (`generate_lead`).
4. Finalmente, executa header redirect `302` pro WhatsApp parametrizado com UTMs e pré-texto dinâmico.

## 8. Galeria de Resultados & Normativa Ética

_A arquitetura prevê bloqueio nativo:_ Imagens no Banco de Dados possuem coluna `isPrivate`. A API só serve esses arquivos se encontrar o Cookie JWT de um Auth válido de Administrador/Doutor. Isso permite criar uma ferramenta forte de venda dentro do consultório focado no portfólio rico, resguardando direitos de uso público do Conselho de Odontologia.

## 9. Arquitetura de Blog para SEO Local

Renderizado estaticamente usando Incremental Static Regeneration (ISR).
Se houver uma postagem _“Preenchimento Labial em Uberlândia”_, Next gera um artefato `.html` e manda para a CDN regional.
A performance é o fator primário que garantirá a ultrapassagem de sites legados da região nas pesquisas de celular do Google.

## 10. Schema Markup Estruturado (JSON-LD)

Arquivados no `<head>` usando next metadatas dinâmicas, inseriremos JSON de forma Server-Side para assegurar parse total dos indexadores do Google.

- **`@type: MedicalClinic`**: Informando o nome "Dra. Mariana Mattos", endereço formal do UMC e CRO responsável.
- **`@type: FAQPage`**: Absorvendo o componente Accordion das perguntas, habilitando respostas orgânicas no Google e Google Assistants.

## 11. Performance e Otimização Core Web Vitals

- A tag nativa de Imagem do Next.js é configurada em `next.config.ts` apontando pro domínio do Cloudinary. Ela corta e injeta formatação WEBP reduzindo banda.
- Lazy Initialization nas bibliotecas grandes de animação.
- `preconnect` para origens como _fonts.googleapis.com_.
- Layout shifts quase nulos devido aos contêineres dimensionados fixamente no Tailwind.

## 12. Segurança Generalizada

- **Escopo de Risco:** Nenhuma variável de Banco de dados `DATABASE_URL` tem repasse pro lado Client com `NEXT_PUBLIC_`. Elas existem só no Node Process.
- **Prevenção de Abuso:** Rate Limiting do lado Next.js (no Middleware) para API actions como "Salvar Quiz", coibindo spammers.
- Criptografia de Senha do painel usa `bcrypt`.
- O Painel é protegido no Edge com `next/headers` conferindo token via Middleware, de modo que nem tela renderiza se não autorizado.

## 13. LGPD, HIPAA compliance baseline

- **Transparência:** Todos forms têm caixa desmarcada explícita de "Autorizo Contato e Armazenamento".
- **Deleção Programática:** Botão no Painel Admin permite que um Lead/Paciente cumpra com seu direito ao "Soft Delete" ou exclusão total em conformidade com as regras brasileiras do uso da informação sensível na área da saúde.
- Banner de gestão de Consentimento (Cookies do Pixel Meta e GA4 não operantes até aceite explícito) usando LocalStorage para retenção do _flag_.
