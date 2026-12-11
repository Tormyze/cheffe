# 🍳 Cheffe

> 🔗 Documento em [Português BR](./README.pt-br.md)

![CI](https://github.com/Tormyze/cheffe/actions/workflows/ci.yml/badge.svg)

A modern, responsive, and functional **full-stack Brazilian recipe application**.

![Thumb](https://github.com/user-attachments/assets/0ba9623b-40a8-4194-84cc-ff4d340261ba)

🔗 Access the live project: [Cheffe](https://cheffe-smoky.vercel.app)

---

## 🥗 About the Project

**Cheffe** is an interactive platform for discovering, creating, and organizing Brazilian recipes with a clean, responsive, and accessible experience.

The application combines a React and TypeScript frontend with a Node.js/Express REST API, Prisma ORM, and PostgreSQL. It supports recipe discovery and management, user profiles, authentication, favorites, and image uploads. The frontend is deployed on **Vercel**, while the API runs on **Render**.

> 📌 **Project Status:** Cheffe is a production-ready Full-Stack Application. The frontend is hosted on **Vercel**, and the Node.js/Express API powered by **Prisma ORM** and **PostgreSQL** is hosted on **Render**.

## 🎨 Design & AI-Assisted Workflow

The project follows a Figma-first design workflow:

- **UI/UX Design:** Screens, components, and design system decisions are structured in **Figma**, with the official Figma MCP configured in [`.mcp.json`](./.mcp.json) to support design-to-code collaboration.
- **Design consistency:** Reusable React components mirror the visual language defined in Figma, including profile cards, recipe cards, buttons, inputs, and responsive states.
- **AI-Assisted Engineering:** **GitHub Copilot** and **Gemini** supported architecture refactoring, API integration, accessibility improvements, testing, and deployment workflows.

## ♨️ Project Goals

The project brings together React, TypeScript, REST API design, JWT authentication, Prisma, PostgreSQL, image processing, and cloud storage, with automated testing and a containerized local development environment.

## 🛠️ Technologies & Tools

**Languages**, **frameworks**, and **tools** used to build this project:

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

## ✨ Features

- [x] Discover recipes with search, category filters, details, and interactive preparation steps;
- [x] Create and manage recipes, profiles, and favorites with authenticated, owner-protected actions;
- [x] Upload recipe photos and avatars, with image validation, WebP optimization, and Supabase Storage;
- [x] Persist relational data in PostgreSQL through Prisma migrations;
- [x] Run frontend and backend test suites with Vitest (and Supertest for API tests);
- [x] Validate pull requests and pushes to `main` with GitHub Actions: lint, tests, and builds;
- [x] Run the app, API, database, and migrations locally with Docker Compose.

## 🧪 Testing, CI & Local Development

The GitHub Actions CI workflow runs on pushes and pull requests targeting `main`. It checks the frontend with linting, tests, and a production build, and the backend with Prisma migrations, tests, and a build.

Docker Compose starts PostgreSQL, applies migrations, and runs the API and frontend for local development. Create `server/.env` from [`server/.env.example`](./server/.env.example), then run `docker compose up --build`. The frontend is available at `http://localhost:5173` and the API at `http://localhost:3001`.

---

💻 Developed by [Tormyze](https://github.com/Tormyze)
