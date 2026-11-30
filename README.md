# StudioSpend

StudioSpend is a desktop app for Azeem Photo Studio, built with SolidJS + Wails3.

Manage studio expenses, monthly reports, and backups, offline, on desktop.

## Pages

- Dashboard
- Expenses
- Monthly Report
- Backup & Settings

## Theme

Obsidian Emerald theme, variables only, no hardcoded colors.

## Getting Started

    wails3 dev

This starts the app in development mode with hot reload.

## Build

    wails3 build

This creates a production executable in the `bin` folder.

## Project Structure

- `frontend/` - SolidJS frontend, HTML, CSS, TypeScript
- `main.go` - Go backend entry point
- `frontend/src/` - SolidJS components, store, pages

## Stack

- Wails3 - Desktop window + WebView
- SolidJS - Frontend UI
- Go - Backend logic
- SQLite - Local storage

## Notes

- Add Expense button is placeholder for now, modal comes later.
- Expenses table scrolls only, whole page does not scroll.
- No props drilling, components read from store.
