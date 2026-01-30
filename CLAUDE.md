# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

請遵循 docs/REACT_CODING_STANDARDS.md 中的所有規範。

## Build & Development Commands

- `npm run dev` - Start Vite development server with HMR (default port 5173)
- `npm run build` - Type-check and build for production
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run format` - Run Prettier on src files
- `npm run type-check` - Run TypeScript type checking
- `npm run preview` - Preview production build locally

## Tech Stack

- **React 19.2.0** - Latest React with new features
- **TypeScript 5** - Strict mode enabled
- **Vite (rolldown-vite)** - Uses Rolldown instead of esbuild for builds
- **Tailwind CSS 4** - Utility-first CSS framework
- **ESLint 9** - Flat config with TypeScript and React plugins
- **Prettier** - Code formatting with Tailwind class sorting
- **Husky + lint-staged** - Pre-commit hooks for linting and formatting

## Architecture

This is a React + Vite + TypeScript starter template.

**Entry points:**

- `index.html` - HTML entry, mounts React to `#root` div
- `src/main.tsx` - React entry point, renders App component
- `src/App.tsx` - Root React component

**Key directories:**

- `src/` - Application source code
- `src/assets/` - Static assets (images, SVGs)
- `public/` - Files served as-is at root
