# Plano Técnico e Arquitetura: Dra. Mariana Mattos

Este documento define a fundação técnica, stack e guias de implementação para o portal premium de Harmonização Facial.

## Stack Tecnológico
- **Framework:** Next.js (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS (v4)
- **Animações:** Framer Motion (primário) + CSS nativo
- **Componentes Base:** shadcn/ui (apenas quando justificado, priorizando customização premium)
- **Banco de Dados:** PostgreSQL via Prisma ORM
- **Armazenamento de Imagens:** Cloudinary (foco em otimização automática) / AWS S3
- **Painel Administrativo:** Next.js (rotas fechadas com middleware) ou payloadCMS/Sanity se headless for adotado.

---

## 1. Arquitetura de Pastas (Next.js App Router)

```text
/
├── app/
│   ├── (public)/                 # Rotas públicas com layout compartilhado
│   │   ├── page.tsx              # Home premium
│   │   ├── tratamentos/          # Landing pages de tratamentos
│   │   │   ├── [slug]/page.tsx   # Ex: /tratamentos/toxina-botulinica
│   │   ├── metodo/page.tsx       # Landing page aprofundada do método
│   │   ├── casos/page.tsx        # Galeria de Resultados
│   │   ├── blog/                 # Blog SEO
│   │   │   ├── [slug]/page.tsx
│   │   └── layout.tsx            # Header e Footer públicos
│   ├── (admin)/                  # Painel interno
│   │   ├── admin/
│   │   │   ├── dashboard/
│   │   │   ├── leads/            # Gestão do Quiz
│   │   │   ├── casos/            # Upload de portfólio
│   │   │   └── layout.tsx        # Layout restrito com autenticação
│   ├── api/                      # Rotas de API (Next.js)
│   │   ├── quiz/submit/
│   │   └── webhooks/
│   ├── globals.css               # Tema Tailwind + Variáveis CSS
│   └── layout.tsx                # Contextos globais (Tema, Analytics, Fontes)
├── components/
│   ├── ui/                       # Componentes base (shadcn customizados)
│   ├── sections/                 # Componentes maiores da página
│   │   ├── HeroPremium.tsx
│   │   ├── MapaHarmonia.tsx
│   │   ├── QuestoesFace.tsx
│   │   └── ProvaSocial.tsx
│   ├── shared/                   # Componentes reutilizáveis
│   │   ├── QuizFacial.tsx
│   │   ├── AccordionFAQ.tsx
│   │   └── WhatsAppFab.tsx
│   └── form/                     # Inputs e validações
├── lib/
│   ├── prisma.ts                 # Instância Prisma
│   ├── utils.ts                  # Helpers (cn, formatações)
│   └── whatsapp.ts               # Lógica de roteamento de leads
├── prisma/
│   └── schema.prisma             # Modelagem do banco
└── public/                       # Assets estáticos premium
```

---

## 2. Modelagem de Dados (Prisma Schema)

O banco de dados gerenciará contatos (Leads do Quiz), publicações (Blog) e portfólio (Casos de Estudo).

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model LeadQuiz {
  id              String   @id @default(cuid())
  nome            String
  email           String?
  telefone        String
  queixaPrincipal String
  objetivo        String
  faixaEtaria     String
  origemURL       String?  # Saber de qual página o quiz foi preenchido
  status          String   @default("NOVO") // NOVO, EM_ATENDIMENTO, AGENDADO
  createdAt       DateTime @default(now())
}

model PacienteCaso {
  id             String   @id @default(cuid())
  titulo         String
  descricao      String   @db.Text
  categoria      String   // Contorno, Pele, Terço Superior
  imagemAntesUrl String?
  imagemDepoisUrl String
  relato         String?  @db.Text // Depoimento associado
  isPublic       Boolean  @default(false)
  createdAt      DateTime @default(now())
}

model BlogPost {
  id          String   @id @default(cuid())
  slug        String   @unique
  titulo      String
  resumo      String
  conteudo    String   @db.Text // Markdown ou HTML
  imagemCapa  String
  seoTitle    String?
  seoDesc     String?
  publishedAt DateTime?
  createdAt   DateTime @default(now())
}
```

---

## 3. Fluxo do Quiz e Geração de Leads
1. **Frontend:** O componente `<QuizFacial />` apresenta 3 ou 4 passos rápidos em estado React (foco nas queixas, não em jargões médicos).
2. **Coleta Inicial:** Nenhuma barreira de dados no início; focado em empatia.
3. **Conversão (Último Passo):** Pede-se o nome e WhatsApp para "receber a análise prévia e agendar o horário".
4. **Backend (App Router API):** Salva no banco PostgreSQL (`/api/quiz/submit`).
5. **Automação:** Ao salvar, gera um link direto de API do WhatsApp (ex: `wa.me/5534XXXX?text=Olá, sou a Maria, acabei de preencher a análise facial com queixa em 'Olhar Cansado'.`).
6. **Redirecionamento:** O usuário clica e já cai no WhatsApp do concierge com as informações carregadas.

---

## 4. Integração do WhatsApp (WhatsApp Contextual)
**Engenharia de Prompt:** Não deve ser um simples "Fale conosco".
- Botões hero: `wa.me/...&text=Olá, gostaria de entender como funciona a primeira consulta do Método Proporção Natural.`
- Página de Toxina Botulínica: `wa.me/...&text=Olá, estava lendo sobre o uso terapêutico e preventivo da Toxina Botulínica e tenho uma dúvida...`
- Isso salva a atendente (concierge) de perguntar "O que você deseja?"

---

## 5. Estratégia de SEO e Desempenho
- **Metadata Dinâmica:** O Next.js construirá SEO com foco local (`Harmonização Facial Uberlândia`). As páginas de blog atingirão "Long-tails" (ex: "Qual a diferença entre preenchimento e bioestimulador?").
- **Imagens:** Obrigatório uso de `<Image />` do Next.js. Integrar Cloudinary para converter automaticamente todas as fotos de resultados para WebP/AVIF sem carregar o tráfego do Vercel.
- **Fontes:** Carregadas via `next/font/google` (`Inter` para leitura, `Playfair Display` ou `Instrument Serif` para títulos). Sem FOUT.
- **Microdados Schema.org:**
  - `MedicalBusiness`: Informando endereço do UMC, Horário de Atendimento e CRO.
  - `FAQPage`: Injetado na seção FAQPremium via JSON-LD.
  - `Article`: No blog.

---

## 6. Cuidados Críticos de Segurança e Acessibilidade (LGPD)
- **Acessibilidade Clínico-Cromática:** O fundo `ivory` ou dourado deve ter contraste WCAG adequado ao texto `stone-900`. Usar ferramentas de teste de contraste.
- **Transparência de Cookies:** Banner LGPD sutil, design integrado. Explicar claramente que os dados do Quiz são para agendamento.
- **Uso de Imagens:** Garantir blur nativo de rostos inteiros no painel admin se a paciente não for "Caso Público Completo". Todo caso no banco deve ter um campo indicando `termoAssinadoUrl` num CMS de back-office.
- **Analytics:** Server-side tracking via Google Tag Manager para pixel do Meta/AdWords, mitigando bloqueadores nos navegadores Safari.

---

## 7. Componentes e Estruturas Opcionais
- **GSAP:** Embora o Framer Motion seja suficiente em quase tudo, o GSAP com o plugin ScrollTrigger pode ser avaliado se o *Mapa da Harmonia Facial* exigir manipulação complexa de SVG e animação atrelada aos pixels finos da barra de scroll (`pin`, `scrub`).
- **Dashboard Admin:** Para um MVP clínico, o painel focado em gerenciar Leads e Aprovar/Ocultar Relatos. Interface simples com Tailwind + Recharts (para mostrar engajamento do Quiz).
