# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

請遵循 docs/REACT_CODING_STANDARDS.md 中的所有規範。

## Build & Development Commands

- `npm run dev` - Start Vite development server with HMR (default port 5173)
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## Tech Stack

- **React 19.2.0** - Latest React with new features
- **Vite (rolldown-vite)** - Uses Rolldown instead of esbuild for builds
- **ESLint 9** - Flat config format with React hooks and Fast Refresh plugins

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
