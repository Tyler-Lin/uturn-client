# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

請遵循 docs/REACT_CODING_STANDARDS.md 中的所有規範。

## Build & Development Commands

- `npm run dev` - Start Vite development server with HMR (default port 5173)
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Run ESLint with auto-fix
- `npm run format` - Run Prettier on src files
- `npm run preview` - Preview production build locally

## Tech Stack

- **React 19.2.0** - Latest React with new features
- **Vite (rolldown-vite)** - Uses Rolldown instead of esbuild for builds
- **Tailwind CSS 4** - Utility-first CSS framework
- **ESLint 9** - Flat config format with React hooks and Fast Refresh plugins
- **Prettier** - Code formatting with Tailwind class sorting
- **Husky + lint-staged** - Pre-commit hooks for linting and formatting

## Architecture

This is a minimal React + Vite starter template. The codebase is JavaScript-only (no TypeScript).

**Entry points:**

- `index.html` - HTML entry, mounts React to `#root` div
- `src/main.jsx` - React entry point, renders App component
- `src/App.jsx` - Root React component

**Key directories:**

- `src/` - Application source code
- `src/assets/` - Static assets (images, SVGs)
- `public/` - Files served as-is at root
