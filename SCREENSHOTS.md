# Oryn Screenshot Replacement Guide

Every product-screen slot currently renders a representative UI view wrapped in `src/components/ui/ScreenshotSlot.astro`, marked only with a visitor-safe `Sample data` badge (with `data-screenshot-slot` / `data-screenshot-file` metadata kept strictly in HTML attributes, never visible placeholder captions).

## How to swap in your real screenshots

1. Save your real PNG or WebP captures under `public/screenshots/` using the filenames below.
2. On the page where `<ScreenshotSlot>` is used, pass `imageSrc="/screenshots/<filename>"` (and set `isSampleData={false}` if the capture shows approved non-sample visuals, or keep `isSampleData={true}` if the capture contains representative data).

## Slot Inventory

| Slot ID | File Path | Page | Recommended Ratio / Size | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `product-investigation-flow` | `public/screenshots/product-investigation-flow.png` | `/product` | `16:9` (`1600×900`) | Sequential question → verified investigation steps → follow-up thread |
| `product-metric-definition` | `public/screenshots/product-metric-definition.png` | `/product` | `16:10` (`1440×900`) | Metric & glossary editor screen (`Net Sales` formula, owner, exclusions) |
| `product-assistant-config` | `public/screenshots/product-assistant-config.png` | `/product` | `16:10` (`1440×900`) | Role-specific assistant setup (starter questions, instructions, scoped tables) |
| `product-access-control` | `public/screenshots/product-access-control.png` | `/product` | `16:10` (`1440×900`) | Admin view showing assistant table boundaries and assigned user groups |
| `use-case-sales` | `public/screenshots/use-case-sales.png` | `/use-cases` | `16:10` (`1440×900`) | Sales output: "Which customers placed fewer orders?" |
| `use-case-finance` | `public/screenshots/use-case-finance.png` | `/use-cases` | `16:10` (`1440×900`) | Finance output: "Which customers are driving overdue receivables?" |
| `use-case-operations` | `public/screenshots/use-case-operations.png` | `/use-cases` | `16:10` (`1440×900`) | Operations output: "Which products are building inventory while sales slow down?" |
| `connections-source-setup` | `public/screenshots/connections-source-setup.png` | `/connections` | `16:10` (`1440×900`) | Workspace connections list (`MySQL`, `SQL Server`, `MCP`) |
| `connections-assistant-permissions` | `public/screenshots/connections-assistant-permissions.png` | `/connections` | `16:9` (`1600×900`) | Per-assistant table allowlist & user permissions screen |
