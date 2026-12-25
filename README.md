# Portfas do Tetheus

Minha landing page, onde falo um pouco sobre mim e alguns dos meus projetos. Feita com React,
TypeScript, Vite e SCSS. Espero que tenha ficado legalzinho. 💕

A página está hospedada em [scalibacon.github.io/portfolio/](https://scalibacon.github.io/portfolio/).

## Rodando localmente

```bash
npm install
npm run dev
```

O Vite sobe o projeto em `http://localhost:3000`.

## Scripts

| Script             | O que faz                                             |
| ------------------ | ----------------------------------------------------- |
| `npm run dev`      | Inicia o servidor de desenvolvimento                   |
| `npm run build`    | Checa os tipos e gera o build de produção em `build/`  |
| `npm run preview`  | Serve o build de produção localmente                   |
| `npm run typecheck`| Só checa os tipos                                      |
| `npm run deploy`   | Publica a pasta `build/` no GitHub Pages (`gh-pages`)  |

## Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **SCSS Modules**
- **react-icons** e **react-toastify**

## Estrutura

```
src/
├── components/   # Header, Hero/Testimonials, Postit, Project, Resume, Contact...
├── hooks/        # useTheme, useActiveSection, useInView
├── pages/        # Home
├── styles/       # Design tokens, estilos globais e módulos SCSS
└── assets/       # Imagens e ilustrações
```

> O tema claro/escuro é salvo em `localStorage` e aplicado antes do primeiro paint para evitar
> flash de tema errado.
