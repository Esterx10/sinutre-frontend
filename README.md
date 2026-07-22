# Nutridash (SiNutre — Frontend)

Dashboard de nutrição em React, parte do sistema **SiNutre — Sistema de Ingestão de Macronutrientes**, desenvolvido para a disciplina de ADS (Análise e Desenvolvimento de Sistemas) — IFPI.

🔗 **Produção:** https://sinutre-frontend-two.vercel.app

🔗 **Repositório do backend:** https://github.com/Esterx10/sinutre-backend

## Stack

- Vite 6 + React 19 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- daisyUI v5 (plugin do Tailwind)
- @phosphor-icons/react para os ícones
- Axios para consumo da API
- ESLint 9 (flat config) + typescript-eslint

## Funcionalidades desenvolvidas

### Requisitos obrigatórios

- [x] Login via GitHub OAuth
- [x] Cadastro de uma refeição (com itens, gramas e cálculo automático de macros)
- [x] Listagem de refeições cadastradas

### Requisitos complementares

| Ref | Descrição | Status |
|---|---|---|
| 01 | Alterar um alimento cadastrado | ✅ Feito |
| 02 | Excluir um alimento cadastrado | ✅ Feito |
| 03 | Validação de dados no cadastro/alteração do alimento | ✅ Feito |
| 11 | Logout do usuário | ✅ Feito |
| 12 | Mudança de cores da interface | ✅ Feito |

## Estrutura

```
src/
├── components/
│   ├── cards/      # AddMealCard, TotalMealsCard
│   ├── forms/      # FormField
│   ├── layout/     # Sidebar, SidebarBrand, SidebarItem, Header
│   ├── macros/     # MacroStat, MacroStatsBar
│   ├── meals/      # MealActionButton, MealFab, MealsList/Table…
│   └── modal/      # AddMealModal, AddFoodModal e suas sub-partes
├── constants/      # MEAL_CATEGORIES, NAV_ITEMS
├── context/        # AuthContext (autenticação)
├── data/           # mocks de usuário, macros e refeições
├── hooks/          # useMealModal
├── lib/            # cliente HTTP (api.ts)
├── pages/          # LoginPage, DashboardPage, DietFoodPage
├── routes/         # definição de rotas e proteção de rotas
├── services/       # chamadas à API (mealService, foodService)
├── styles/         # tailwind + tema sinutre (roxo)
├── types/          # tipos de domínio
├── App.tsx
└── main.tsx
```

## Como rodar localmente

```bash
npm install
npm run dev
```

O frontend espera que o backend (`sinutre-back`) esteja rodando simultaneamente. Configure a variável `VITE_API_URL` no seu `.env` apontando para o endereço do backend (ex: `http://localhost:3333`).

## Scripts

```bash
npm run dev      # servidor de desenvolvimento (vite)
npm run build    # build de produção (tsc -b + vite build)
npm run lint     # ESLint em todo o projeto
npm run preview  # preview do build
```

## Tema

O tema customizado `sinutre` (paleta roxa) está definido em
`src/styles/theme.css` usando a sintaxe `@plugin 'daisyui/theme'` do daisyUI v5.
