# 🎯 ValoSkin

A premium, ultra-fast Valorant weapon skin database and showcase dashboard. Built with React and Tailwind CSS, this web application utilizes local tactical asset logs to present real-time skins, chroma modifications, and high-definition gameplay demonstration streams with optimal client performance.

![React](https://shields.io)
![Tailwind CSS](https://shields.io)
![Vite](https://shields.io)

---

## ✨ Features

- **Performance-Driven Rendering**: Implements dynamic pagination loading strictly 12 items at a time. Utilizes an internal infinite scroll listener to maintain 60 FPS scrolling and zero page refresh lag.
- **Dynamic Content Modals**: Click on any cosmetic card profile to inspect the item, toggle through individual **Chroma Swatches (re-colors)**, and pull active upgrades.
- **Gameplay Demonstration Streams**: Plays inline video showcases loops directly from live files for upgradable weapon finishes (e.g., Prime, Reaver VFX).
- **Rarity Tier Badges**: Dynamically parses weapon assets to map Select, Deluxe, Premium, Ultra, and Exclusive editions with official themed border gradients.
- **Dual Visual Modes**: Supports seamless, hot-swappable **Light and Dark modes** utilizing a sticky blurred glass top navigation shell.
- **Zero Cross-Origin Blocking**: Bypasses external CORS proxy downtime by pulling secure tactical schemas directly from a clean local static file.

---

## 🛠️ Tech Stack

- **Framework**: React 18 (Vite Template)
- **Styling UI**: Tailwind CSS v4
- **State Engines**: React Hooks (`useState`, `useEffect`, Custom Scroll Hooks)
- **Assets Engine**: Raw database array provided by the official community Valorant-API schema

---

## 📦 Project Directory Structure

```text
valorant-skins-app/
├── public/
│   └── skins.json         # Complete 3MB local weapon database
├── src/
│   ├── App.jsx            # Main view shell & filter management
│   ├── SkinModal.jsx      # Theme-aware pop-up overlay and video container
│   ├── useSkinLoader.js   # 12-item chunk pagination scrolling engine
│   ├── index.css          # Tailwind configurations & custom dark variant overrides
│   └── main.jsx           # Client DOM injection point
└── package.json
```

---

## 🚀 Getting Started

Follow these steps to spin up a local copy of your development server:

### 1. Clone & Navigate
```bash
git clone <your-repository-url>
cd valorant-skins-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to the generated address (usually `http://localhost:5173/`).

---

## 🧑‍💻 Author

Created with 🎯 by **JtobiasDev**
