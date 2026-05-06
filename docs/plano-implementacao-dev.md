# Plano de Implementação Técnico: Plataforma Premium UMC

## 1. Nova Arquitetura de Componentes
A arquitetura seguirá princípios de "Feature-Sliced Design", mas adaptada para Next.js App Router (15+).

```text
├── app/
│   ├── (admin)/                # Rotas protegidas do painel
│   │   ├── admin/leads/
│   │   ├── admin/cases/
│   │   └── admin/config/
│   ├── (public)/               # Rotas visíveis
│   │   └── page.tsx            # Home unificada
│   ├── api/                    # Endpoints internos
│   │   ├── upload/
│   │   ├── leads/
│   │   └── cases/
│   └── layout.tsx
├── components/
│   ├── globais/                # Navbar, CTAFooter
│   ├── ui/                     # shadcn/ui base
│   └── secoes/                 # Módulos específicos da Home
└── lib/
    ├── prisma.ts               # Cliente db
    └── cloudinary.ts           # Upload de imagens
```

## 2. Nova Ordem da Home
O fluxo narrativo foi reorganizado para conduzir do estado de dor/desejo até a conversão lógica.

1. **HeroPremium** (A promessa unificada + Imagem gerenciável)
2. **ManifestoIntegrado** (Fusão: "O excesso denuncia" + "Ser natural é decisão")
3. **AutoridadeDraMariana** ("A mão que cuida, o olhar que vê")
4. **MetodoProporcao** (Técnico, racional, proporções animadas)
5. **MapaHarmoniaFacial** (Interação técnica por região do rosto)
6. **SecaoTratamentos** (Queixas convertidas em abordagens clínicas)
7. **SecaoAntesDepois** (Casos clínicos baseados no slider)
8. **JornadaExperiencia** (Serviço, acolhimento, emocional)
9. **FAQPremium** (Objeções reais desconstruídas)
10. **QuizFacial** (Análise Facial Inicial - Warm Lead)
11. **CTAFooter** (Rodapé híbrido com CTA direto - Hot Lead)

## 3. Componentes a Criar
- `ManifestoIntegrado`: União das quebras de padrão e textos fortes.
- `SecaoTratamentos`: Integração das dores da paciente com os métodos de tratamento, substituindo os cards frios.
- Telas de Dashboard Admin: `LeadTable`, `BeforeAfterManager`.

## 4. Componentes a Refatorar
- **Hero**: Remover logiche de multi-promessas; conectar imagem de background/vídeo ao banco (`SiteConfig`).
- **AutoridadeDraMariana**: Ajustar layout com foto editorial, palavras flutuantes e copy revisado.
- **MetodoProporcao**: Inserir SVG animados via framer-motion sobre rostos (Golden Ratio).
- **QuizFacial**: Implementar salvamento via fetch API e geração de link dinâmico para o WhatsApp.
- **SecaoAntesDepois**: Conectar slider ao Prisma/BD.
- **CTAFooter**: Consolidar contatos (Maps, Insta, Whats).

## 5. Componentes a Remover
- `Footer` antigo (Substituído pelo `CTAFooter`).
- Módulos redundantes de manifesto / Filosofia duplicados.
- Seletor A/B/C do Hero (Variações agora são desnecessárias frente ao copy validado).
- `QueixasFacial` antigo (Focado demais no problema).

## 6. Estrutura de Dados e 7. Modelos Prisma

Abaixo o schema base do `schema.prisma`.

```prisma
// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String?   @unique
  password      String?
  role          String    @default("ADMIN")
}

model Lead {
  id              String   @id @default(cuid())
  name            String
  phone           String
  inferredProfile String
  responses       Json     // Respostas brutas
  createdAt       DateTime @default(now())
  status          String   @default("NEW") // NEW, CONTACTED, SCHEDULED
}

model BeforeAfterCase {
  id          String   @id @default(cuid())
  category    String
  title       String
  description String
  beforeUrl   String
  afterUrl    String
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
}

model SiteConfig {
  id          String   @id @default("global")
  heroMedia   String?  // Video URL ou Image URL
  whatsappNum String   @default("5534900000000")
  baseDelay   Int      @default(0)
}
```

## 8. Rotas Admin Protegidas
*Necessitam de middleware Auth.js validando `role === 'ADMIN'`.*
- `/admin` (Resumo: Leads do dia, Total Cases).
- `/admin/leads` (CRM simples: DataTable com exportação CSV).
- `/admin/cases` (CRUD dos Antes e Depois).
- `/admin/config` (Configurações do Hero e WhatsApp).

## 9. Fluxos de Upload (Cloudinary/S3)
Para a seção de Antes e Depois e config do Hero:
1. Cliente seleciona arquivo.
2. Faz requisição para `/api/upload/signature` (Evita expor secrets).
3. Upload feito diretamente do navegador Client-Side para o serviço de storage (Cloudinary via SDK ou presigned URL S3).
4. Retorna a URL segura e salva no Postgres via Prisma.
5. Revalidação da Home (`revalidatePath('/')`).

## 10. Plano de Migração
- **Fase 1 (Front-end Estático)**: Implementar todas as refatorações de interface na `page.tsx`. Manter dados mockados por enquanto para validar UI/UX (Motion, Sliders).
- **Fase 2 (Back-end & DB)**: Subir Postgres com Prisma, definir Auth.js.
- **Fase 3 (Integração)**: Ligar Quiz ao Postgres (Leads). Ligar Antes/Depois ao Prisma.
- **Fase 4 (Admin Pane)**: Desenvolver CMS básico para Dra. Mariana.

## 11. Priorização das Tarefas (Sprints)
- **Sprint 1**: Arquitetura e Refatoração Pura de UI (Hero, Manifesto, Autoridade, Footer). *Alta Priorização Comercial.*
- **Sprint 2**: Seções Interativas (Slider Antes/Depois, Quiz Facial Refatorado, Mapa da Harmonia). *Média/Alta Priorização.*
- **Sprint 3**: Banco de Dados, Prisma, NextAuth e Painel Admin. *Infraestrutura.*
- **Sprint 4**: CRM Pipeline, QA, Launch.

## 12. Estimativa de Complexidade (Story Points 1-5)
- Slider Antes/Depois (Mobile Touch + Desktop Hover): **3**
- Quiz com Integração de CRM e WhatsApp Dynamic: **3**
- Sticky Scroll no Método (animação de vetores): **4**
- Setup Prisma + NextAuth + Upload: **4**
- Montagem do Admin (Dashboard de Leads): **3**
- Refatoração de Textos e Layout (Hero/Autoridade/Footer): **2**

## 13. Riscos Técnicos
- **Performance do Slider no Mobile**: Eventos de `touchmove` disparam centenas de vezes. Usar `passive: true` ou `framer-motion` hooks (`useMotionValue`) para não gargalar o re-render do React.
- **Imagens Pesadas**: Fotos de antes/depois sem otimização travam o site. *Mitigação*: Configurar Next/Image sizes e Cloudinary quality params f_auto,q_auto.
- **LGPD em Leads Médicos**: Cuidar ao armazenar dados de saúde (mesmo que estéticos) no DB. *Mitigação*: Termo obrigatório (Opt-in LGPD no Quiz).

## 14. Recomendações de Performance
- Os componentes `QuizFacial`, `SecaoAntesDepois`, e `Hero` contêm lógica de cliente intensa (`'use client'`). Isolá-los ao máximo na árvore.
- O componente de mapa facial interativo deve carregar lazily (`next/dynamic`) caso afete o TTI (Time to Interactive).
- Trocar gradientes via DOM por gradientes via CSS Classes (Tailwind) para liberar thread da GPU.

## 15. Recomendações de Acessibilidade
- Contrastes escuros exigem testes (Stone-950 com Stone-500). Ferramentas de validação AA / AAA.
- Todos botões de CTA e os controllers interativos (Slider Antes e Depois) precisam funcionar via TECLADO (tabIndex, arrow keys).
- Tags `aria-label` obrigatórias em ícones como WhatsApp e botões prev/next.

## 16. Checklist Final de QA
- [ ] Verificação em Retina Displays: Texto fino não sumiu?
- [ ] Teste de 3G: Imagens do slider quebram a rolagem se não baixarem imediatamente? (Solução: Blur Data URL).
- [ ] O Hover do slider não interrompe a rolagem no mobile?
- [ ] Quiz: Nome limpo passa pro WhatsApp corretamente (sem chars corrompidos de URL encode)?
- [ ] Opt-In clicado de fato desce para o banco de dados?
- [ ] Safari iOS: O gap/altura dinâmica (100vh) causa saltos no Hero? (Usar `100dvh`).
- [ ] Os leads duplicam se o usuário clicar 2x rápido? (Adicionar state `isSubmitting`).
