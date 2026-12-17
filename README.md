# Book a Fly

[![Leer en español](https://img.shields.io/badge/Leer_en-Espa%C3%B1ol-3156C7?style=for-the-badge)](README.es.md)

A small flight booking demo built with React and XState. Choose a destination country, add passengers, and view a ticket summary. The interface is in Spanish. This project does not search for real flights or process payments.

**Live demo:** https://mlopezl.github.io/react-state-machine/

## How it works

1. Start from the welcome screen.
2. Select a country as your destination. Country names are loaded from [countries.dev](https://countries.dev/).
3. Add at least one passenger.
4. View the ticket summary and finish the flow. The ticket screen also returns to the welcome screen after five seconds.

XState manages the booking steps, selected country, passenger list, and country-loading state.

## Run locally

You need Node.js and pnpm. The deployment workflow uses Node.js 22 and pnpm 11.

```bash
pnpm install
pnpm start
```

Open http://localhost:3000 in your browser. The destination list requires an internet connection because it is fetched at runtime.

To create a production build locally:

```bash
pnpm run build
```


## Built with

- React
- XState and `@xstate/react`
- Create React App
- [countries.dev](https://countries.dev/) for country names
