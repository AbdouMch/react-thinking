# Thinking in React — Filterable Product Table

A hands-on implementation of the classic [Thinking in React](https://react.dev/learn/thinking-in-react) tutorial, built with React 19, TypeScript, and Vite. The app renders a filterable, searchable product table and demonstrates React's core design methodology: breaking a UI into a component hierarchy, identifying where state should live, and wiring data flow top-down.

## Features

- Filter products by name with a live text search
- Toggle "In stock only" to hide out-of-stock items
- Products grouped by category
- Out-of-stock items visually distinguished

## Tech Stack

| Tool | Version |
|------|---------|
| React | 19 |
| TypeScript | 6 |
| Vite | 8 |
| Node (Docker) | 22 Alpine |

## Project Structure

```
src/
├── Product.ts                        # Product interface (category, name, price, stocked)
├── App.tsx                           # Root component — hardcoded product data
├── components/
│   ├── FilterableProductTable.tsx    # Owns filter state; composes SearchBar + ProductTable
│   ├── SearchBar.tsx                 # Text input + "in stock only" checkbox
│   ├── ProductTable.tsx              # Renders filtered rows grouped by category
│   ├── ProductCategoryRow.tsx        # Full-width category header row
│   └── ProductRow.tsx                # Individual product row
```

**Component tree:**
```
App
└── FilterableProductTable   ← filter state lives here (textSearch, inStockOnly)
    ├── SearchBar            ← controlled inputs, callbacks up to parent
    └── ProductTable         ← receives filtered props, renders rows
        ├── ProductCategoryRow
        └── ProductRow
```

## Getting Started

### Without Docker

```bash
npm install
npm run dev       # http://localhost:5173
```

### With Docker (preferred)

```bash
make up           # Install deps + start dev server
make down         # Stop containers
make logs         # Tail live logs
make shell        # Open a shell inside the container
make build        # Production build inside the container
make add PKG=<name>      # Add a dependency
make remove PKG=<name>   # Remove a dependency
make clean        # Stop containers and wipe node_modules volume
```

The Docker image is Node 22 Alpine, mounts the repo at `/app`, and exposes port `5173`. Configuration lives in `docker.env`.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) then build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |