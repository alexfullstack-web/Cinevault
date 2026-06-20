# 🎬 CineVault

Sistema de catálogo e favoritos de filmes, desenvolvido em React + Vite, com estilização Bootstrap/React Bootstrap e API fake via JSON Server.

Projeto gerado a partir do documento de planejamento `CineVault_Planejamento.docx`.

## Pré-requisitos

- Node.js 18+ instalado
- NPM

## Instalação

```bash
# 1. Instale as dependências do projeto
npm install

# 2. Instale o json-server globalmente (se ainda não tiver)
npm install -g json-server
```

> Observação: o `json-server` já está listado em `devDependencies`, então `npm install` já é suficiente — o passo global é só uma alternativa caso prefira usar o comando `json-server` direto no terminal.

## Como rodar o projeto

Você precisa de **dois terminais** abertos ao mesmo tempo:

**Terminal 1 — API fake (JSON Server):**
```bash
npm run server
```
Isso inicia o JSON Server em `http://localhost:3001`, lendo os dados de `db.json`.

**Terminal 2 — Aplicação React:**
```bash
npm run dev
```
Isso inicia o Vite em `http://localhost:5173`.

Abra `http://localhost:5173` no navegador.

## Login de teste

| E-mail | Senha |
| --- | --- |
| demo@cinevault.com | 123456 |
| ana@cinevault.com | 123456 |

## Estrutura do projeto

```
cinevault/
├── public/
├── src/
│   ├── assets/
│   ├── components/      # Header, Footer, MovieCard, SearchBar, FilterPanel, FavoriteButton, LoadingSpinner
│   ├── context/          # AppContext.jsx — usuário logado e favoritos
│   ├── pages/             # HomePage, MoviesPage, MovieDetailPage, FavoritesPage, DashboardPage, LoginPage
│   ├── routes/            # AppRouter.jsx — rotas públicas e protegidas
│   ├── services/          # api.js — chamadas HTTP ao JSON Server
│   ├── App.jsx
│   └── main.jsx
├── db.json                # Banco de dados fake (usuarios, filmes, favoritos)
└── package.json
```

## Rotas

| Rota | URL | Acesso |
| --- | --- | --- |
| Login | `/login` | Público |
| Home | `/` | Público |
| Catálogo | `/filmes` | Público |
| Detalhes | `/filmes/:id` | Público |
| Favoritos | `/favoritos` | Privado 🔒 |
| Dashboard | `/dashboard` | Privado 🔒 |

## Conceitos de React praticados

- `useState`, `useEffect`, `useContext`, `useParams`
- Props e comunicação entre componentes
- Renderização condicional e de listas
- Rotas protegidas com React Router DOM
- Consumo de API REST fake (JSON Server)
- Estilização Netflix-style com Bootstrap / React Bootstrap

## Próximos passos sugeridos

- Adicionar paginação no catálogo
- Adicionar cadastro de novos usuários
- Persistir avaliações dos usuários
- Adicionar testes unitários nos componentes principais
