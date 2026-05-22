# ⚖️ Paralegal Landing Page Clone

An extremely aesthetic, modern, and highly interactive legal platform landing page. Built with **Next.js (App Router)**, **Framer Motion**, and **TailwindCSS**, this application features glassmorphism styling, a fluid dark mode toggle, and an interactive physics-driven draggable card canvas with live console telemetry logs.

---

## ✨ Features & Architecture

### 🕹️ Interactive Draggable Canvas
All floating capsules and card elements on the hero dashboard are fully interactive!
- **Fluid Tossing Physics**: Calibrated with realistic deceleration momentum (`dragMomentum={true}`) and spring elastic boundaries (`dragElastic={0.15}`).
- **Interactive Visual States**:
  - **Hover**: Cards scale up gently, follow a subtle organic floating loop, and display a `grab` cursor.
  - **Grab**: Cards elevate, scale to `1.06`, increase depth shadows, and dynamically raise their `z-index` so they float above other UI content.
  - **Dynamic Pause**: Draggable tracking pauses the infinite bobbing animations (`y` keyframes and rotation oscillations) the moment interaction starts to prevent coordinate battles and jitter.

### 📊 Real-time Console Telemetry
Features built-in telemetry that logs real-time interactive coordinate tracking to your browser Developer Console:
- 🟠 **[Drag Start]**: Identifies the card grabbed and prints its starting angle.
- 🟡 **[Dragging]**: Continually streams relative offset `{ x, y }` coordinates, absolute pointer client positions `{ x, y }`, and active rotation.
- 🟢 **[Drag End]**: Outputs final resting offset coordinates on drop.
- Styled with color-coded CSS formats in the terminal console to make debugging seamless.

### 🌗 Smooth Dark Mode Transition
- Uses a customizable theme switcher (`ThemeToggle.jsx`) leveraging `localStorage` and Tailwind's class-based utility configurations.
- Features custom SVG background mesh blobs and layout rails that animate in light and dark settings dynamically.

---

## 🛠️ Tech Stack & Key Files

- **Core**: Next.js 14+ (App Router), React 18
- **Animations**: Framer Motion
- **Styles**: TailwindCSS (Utility CSS), Lucide-react (Icons)
- **Primary Interactive Logic**: [src/components/FloatingCard.jsx](file:///d:/Paralegal/src/components/FloatingCard.jsx)
- **Hero Dashboard Grid Layout**: [src/app/page.js](file:///d:/Paralegal/src/app/page.js)
- **Theme Switcher State**: [src/components/ThemeToggle.jsx](file:///d:/Paralegal/src/components/ThemeToggle.jsx)

---

## 🚀 Getting Started

### 1. Install Dependencies
Initialize and install the necessary package dependencies:
```bash
npm install
```

### 2. Run the Development Server
Start the Next.js development server locally:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the application.

### 3. Verify & Build for Production
To test production optimization, code syntax, and Next.js bundle compression:
```bash
npm run build
```

---

## 💻 Playing with Telemetry (Console Coordinates)

1. Open the website: [http://localhost:3000](http://localhost:3000)
2. Open your browser Developer Tools Console (`F12` or `Ctrl + Shift + I`).
3. Click, grab, and toss the cards (e.g., *Billing*, *Tasks*, *Portal*) to see live styled coordinates streaming directly to your viewport terminal logs!
