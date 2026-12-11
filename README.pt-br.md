# 🍳 Cheffe

> 🔗 Documento em [English](./README.md)

![CI](https://github.com/Tormyze/cheffe/actions/workflows/ci.yml/badge.svg)

Uma aplicação **Full-Stack** moderna, responsiva e funcional de **receitas brasileiras**.

![Thumb](https://github.com/user-attachments/assets/0ba9623b-40a8-4194-84cc-ff4d340261ba)

🔗 Acesse o projeto online: [Cheffe](https://cheffe-smoky.vercel.app)

---

## 🥗 Sobre o Projeto

O **Cheffe** é uma plataforma interativa para descobrir, criar e organizar receitas brasileiras com uma experiência limpa, responsiva e acessível.

A aplicação combina um frontend em React e TypeScript com uma API REST em Node.js/Express, Prisma ORM e PostgreSQL. Oferece descoberta e gerenciamento de receitas, perfis, autenticação, favoritos e upload de imagens. O frontend está hospedado na **Vercel**, enquanto a API roda no **Render**.

> 📌 **Status do Projeto:** O Cheffe é uma aplicação Full-Stack pronta para produção. O frontend está hospedado na **Vercel**, e a API Node.js/Express com **Prisma ORM** e **PostgreSQL** está hospedada no **Render**.

## 🎨 Design & Fluxo de Trabalho com IA

O projeto segue um fluxo de design com o Figma como fonte visual de verdade:

- **Design UI/UX:** Telas, componentes e decisões do Design System são estruturados no **Figma**, com o MCP oficial do Figma configurado em [`.mcp.json`](./.mcp.json) para apoiar a colaboração entre design e código.
- **Consistência visual:** Componentes React reutilizáveis espelham a linguagem visual do Figma, incluindo cards de perfil, cards de receita, botões, inputs e estados responsivos.
- **Engenharia Assistida por IA:** **GitHub Copilot** e **Gemini** apoiaram refatorações de arquitetura, integração da API, melhorias de acessibilidade, testes e fluxos de deploy.

## ♨️ Objetivos do Projeto

O projeto reúne React, TypeScript, desenvolvimento de APIs REST, autenticação JWT, Prisma, PostgreSQL, processamento de imagens e armazenamento em nuvem, além de testes automatizados e um ambiente local conteinerizado.

## 🛠️ Tecnologias e Ferramentas

**Linguagens**, **frameworks** e **ferramentas** utilizadas na construção do projeto:

![Vite](https://img.shields.io/badge/Vite-black?logo=vite)
![React](https://img.shields.io/badge/React-black?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-black?logo=typescript)
![React Router](https://img.shields.io/badge/React_Router-black?logo=reactrouter)
![Tailwind](https://img.shields.io/badge/TailwindCSS-black?logo=tailwindcss)
![Axios](https://img.shields.io/badge/Axios-black?logo=axios)
![Node.js](https://img.shields.io/badge/Node.js-black?logo=nodedotjs)
![Express](https://img.shields.io/badge/Express-black?logo=express)
![Prisma](https://img.shields.io/badge/Prisma-black?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-black?logo=postgresql)
![JWT](https://img.shields.io/badge/JWT-black?logo=jsonwebtokens)
![bcrypt](https://img.shields.io/badge/bcrypt-black)
![Multer](https://img.shields.io/badge/Multer-black)
![Sharp](https://img.shields.io/badge/Sharp-black)
![Supabase](https://img.shields.io/badge/Supabase-black?logo=supabase)
![Vitest](https://img.shields.io/badge/Vitest-black?logo=vitest)
![Supertest](https://img.shields.io/badge/Supertest-black)
![Docker](https://img.shields.io/badge/Docker-black?logo=docker)
![Docker Compose](https://img.shields.io/badge/Docker_Compose-black?logo=docker)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-black?logo=githubactions)
![Vercel](https://img.shields.io/badge/Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Render-black?logo=render)
![Figma](https://img.shields.io/badge/Figma-black?logo=figma)
![MCP](https://img.shields.io/badge/MCP-black)
![Git](https://img.shields.io/badge/Git-black?logo=git)

## ✨ Funcionalidades

- [x] Descubra receitas com busca, filtros por categoria, páginas de detalhes e etapas interativas de preparo;
- [x] Crie e gerencie receitas, perfis e favoritos com ações autenticadas e restritas ao proprietário;
- [x] Envie fotos de receitas e avatares, com validação, otimização WebP e armazenamento no Supabase;
- [x] Persista dados relacionais no PostgreSQL com migrations do Prisma;
- [x] Execute os testes do frontend e backend com Vitest (e Supertest nos testes da API);
- [x] Valide pushes para `main` e pull requests com GitHub Actions: lint, testes e builds;
- [x] Execute a aplicação, API, banco de dados e migrations localmente com Docker Compose.

## 🧪 Testes, CI e Desenvolvimento Local

A pipeline de CI do GitHub Actions é executada em pushes e pull requests para `main`. Ela valida o frontend com lint, testes e build de produção, e o backend com migrations do Prisma, testes e build.

O Docker Compose inicia o PostgreSQL, aplica as migrations e executa a API e o frontend para desenvolvimento local. Crie `server/.env` a partir de [`server/.env.example`](./server/.env.example) e execute `docker compose up --build`. O frontend estará em `http://localhost:5173` e a API em `http://localhost:3001`.

---

💻 Desenvolvido por [Tormyze](https://github.com/Tormyze)
