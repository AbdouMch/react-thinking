# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Local development (without Docker)
```bash
npm run dev       # Start Vite dev server at http://localhost:5173
npm run build     # Type-check and build for production (tsc -b && vite build)
npm run lint      # Run ESLint
npm run preview   # Preview production build
```

### Docker-based development (preferred)
```bash
make up       # Start the container (auto-runs npm install + npm run dev)
make down     # Stop containers
make logs     # Tail live logs
make shell    # Open a shell inside the container
make build    # Build for production inside the container
make add PKG=<name>     # Install a package
make remove PKG=<name>  # Remove a package
make clean    # Stop containers and wipe node_modules volume
```

The Docker setup (Node 22 Alpine) mounts the repo at `/app` and exposes port 5173. Config lives in `docker.env`.

There are no tests configured in this project.

## Architecture

This is a React 19 + TypeScript + Vite app implementing the classic React "Thinking in React" filterable product table example.

**Data model:** `src/Product.ts` defines the `Product` interface (`category`, `name`, `price`, `stocked`). The product data is hardcoded in `App.tsx` and passed down as props.

**Component tree:**
```
App
└── FilterableProductTable   # Owns filter state (textSearch, inStockOnly); composes SearchBar + ProductTable
    ├── SearchBar            # Fully controlled — text input + "in stock only" checkbox; fires callbacks up to parent
    └── ProductTable         # Receives textSearch + inStockOnly props; filters and renders rows
        ├── ProductCategoryRow  # Full-width category header row; rendered when category changes between rows
        └── ProductRow          # Individual product row; unstocked items get class "not-available"
```

**State / filtering:** Fully implemented. `FilterableProductTable` holds `textSearch: string` and `inStockOnly: boolean` via `useState`. `SearchBar` is a controlled component — it receives both values and setter callbacks as props. `ProductTable` filters the product list with a `filterProducts()` helper (checks `inStockOnly` and case-insensitive name match) and uses `renderRow()` to inject a `ProductCategoryRow` whenever the category changes from the previous visible row.