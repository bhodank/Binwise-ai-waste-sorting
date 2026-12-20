# 🌿 BINWISE – Your Intelligent Waste Companion

> **Sort Smart. Live Green.**  
> An AI-powered waste sorting and environmental awareness web application helping students, households, and communities identify everyday waste, reduce recycling contamination, and build better daily sorting habits.

---## 🌐 Live Demo

Try BinWise here:

[Launch BinWise – AI-Powered Waste Sorting Assistant](https://binwise-ai-powered-waste-sorting-assistant.ai.studio/)

## 1. 📖 Project Overview

**BinWise** (`BinWise – AI-Powered Waste Sorting Assistant`) is a full-stack web application built with **React**, **TypeScript**, **Tailwind CSS**, **Express**, and the **Google Gemini API** (`@google/genai`). It combines real-time text and image-based waste classification with guided decision trees, conversational AI support, campus segregation education, an interactive quiz, and personal learning progress tracking.

All Gemini API calls run exclusively on a **server-side Express backend** (`server.ts`, `server/gemini.ts`, and `server/assistant.ts`), keeping API keys completely out of browser bundles. User history, favourites, daily actions, and preferences are stored privately inside browser `localStorage`—uploaded images are never saved permanently.

---

## 2. 🎯 Problem Statement

Improper waste segregation is a widespread challenge in homes, colleges, and communities. People regularly face everyday confusion such as:

- Assuming all plastics, coated coffee cups, or glossy chip packets are recyclable.
- Mixing greasy food containers, used tissues, or wet scraps into clean paper and cardboard recycling loads.
- Throwing batteries, fluorescent lamps, chargers, or electronics into ordinary household trash or recycling bins.
- Uncertainty over local recycling rules, preparation steps (rinsing, drying, flattening, taping terminals), and eco-friendly alternatives.

When waste is mixed at the source, recyclable materials lose quality, landfill pressure increases, and hazardous items create safety and pollution risks.

---

## 3. 🎓 Objectives

- Provide fast, plain-language AI guidance for classifying everyday waste items into **5 main categories** and **33 subcategories**.
- Support both **text search** and **photo-based waste identification**, including identifying multiple visible items separately.
- Communicate uncertainty responsibly using **conservative confidence levels** (`High`, `Medium`, `Low`) and **clarification prompts** instead of guessing blindly.
- Offer **educational modules** tailored for students, households, and beginners—including **Campus Mode**, **Waste Wise Challenge**, **Why Is This Confusing?**, and **Environmental Learning Cards**.
- Encourage lower-waste habits with **Smarter Eco Alternatives** and **One Green Action a Day**.
- Maintain **privacy and accessibility** with server-side secret handling, no permanent image storage, keyboard-friendly controls, **High Contrast mode**, and **English & Kannada (`ಕನ್ನಡ`)** interface support.

---

## 4. ✨ Key Features

| Feature | Description |
| :--- | :--- |
| **Smart Waste Search** | Autocomplete search bar backed by a 30-item quick directory, everyday descriptions, recent searches, popular items, material/category filters, typo suggestions (*"Did you mean?"*), and keyboard navigation (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`). |
| **AI Text Classification** | Live classification through `/api/classify` returning main category, subcategory, recyclability status, explanation, preparation steps, step-by-step disposal instructions, environmental impact, interesting fact, common mistake, local-rules reminder, and confidence level. |
| **Identify Waste from Image** | Drag-and-drop or file-picker upload supporting **JPG, JPEG, PNG, and WEBP** (up to 5 MB) with preview, remove/replace controls, multi-item identification (up to 6 visible items), confirmation prompts for ambiguous items, and unclear-photo handling. |
| **Smarter Eco Alternatives** | Practical, reusable, and lower-waste swap suggestions displayed alongside classification results in English and Kannada. |
| **Floating AI Waste Assistant** | Persistent chat button opening an accessible conversation drawer with session memory, quick starter prompts, follow-up questions for unclear items, and reset controls. |
| **Help Me Sort This (Decision Tree)** | 5-step guided wizard (material, cleanliness, electronic check, chemicals/batteries check, damaged/broken check) with a conservative category recommendation and optional AI explanation, prep tips, and alternatives. |
| **Explore Waste Items** | Responsive searchable directory with **8 sections** and **70 common items**; clicking any item triggers a live Gemini classification (no fake AI results). |
| **Waste Guide** | Reference library of **27 curated everyday waste items** filterable across all 5 waste streams. |
| **Search History & Favourites** | Browser-local tracking of the **last 20 searched items** (with repeat search, remove item, and clear history) plus pinned favourites. |
| **Campus Mode** | Student-friendly segregation guides for **5 campus areas**, **12 Green Campus Tips**, a **10-item awareness checklist**, and a quick-sort quiz. |
| **Waste Wise Challenge** | Interactive quiz with **3 difficulty levels** (Beginner, Intermediate, Advanced), **5 unique questions per level** (15 total), immediate feedback, explanations, progress bar, scoring, and restart/level switching. |
| **My Green Journey** | Personal learning dashboard displaying total items classified, categories explored (`X/5`), most searched category, learning progress indicator, category distribution chart, and 7-day awareness activity strip. |
| **One Green Action a Day** | Rotating set of **10 practical daily actions** with completion toggles and total completed count stored in `localStorage`. |
| **Learning Hub** | **Why Is This Confusing?** accordion (**6 common mix-ups**) and **Environmental Learning Cards** (**6 factual cards** covering recycling facts, myths vs. facts, mistakes, materials, tips, and awareness). |
| **Accessibility & Bilingual UI** | Toggle between **English (`en`)** and **Kannada (`ಕನ್ನಡ` / `kn`)** plus **High Contrast mode** in both desktop and mobile navigation, with reduced-motion respect and semantic ARIA labels. |

---

## 5. 🤖 AI-Powered Waste Classification & Image Identification

All AI features use the **`@google/genai` Interactions API** (`store: false`) running exclusively on the backend with structured JSON schemas and prompt-injection guardrails.

### Backend API Endpoints

| Endpoint | Method | Body Limit | Purpose |
| :--- | :---: | :---: | :--- |
| `/api/health` | `GET` | — | Simple service health check (`{ ok: true, service: "binwise" }`). |
| `/api/classify` | `POST` | `16 KB` | Classifies a waste item text query (with optional user clarification detail). |
| `/api/identify-image` | `POST` | `8 MB` | Analyzes an uploaded JPG, PNG, or WEBP photo (validated to 5 MB raw max + magic-byte verification) and returns identified items separately or asks for confirmation/a clearer image. |
| `/api/chat` | `POST` | `32 KB` | Conversational waste-sorting assistant keeping session context (up to 16 messages, max 1,000 characters each) in English or Kannada. |
| `/api/decision-explain` | `POST` | `16 KB` | Generates extra explanation, follow-up question, preparation tips, and eco alternatives for the guided decision tree in English or Kannada. |

### Safety & Reliability Guardrails

- **Image Validation:** Checks both declared MIME type and binary **magic bytes** (`JPEG`, `PNG`, `WEBP`) on the server, enforcing a 5 MB file size limit.
- **No Permanent Storage:** Uploaded photos exist only in memory during request processing and are never written to disk or `localStorage`.
- **Rate Limiting:** Shared per-IP request throttling protects API routes against excessive traffic.
- **Hazardous Waste Safety:** Batteries, fluorescent lamps, paint containers with residue, chemical containers, and certain cleaning product containers are forced to `needsSpecialHandling: true` with explicit warnings against ordinary recycling/trash disposal.
- **Conservative Confidence:** If an AI explanation contains uncertainty phrasing (*"varies"*, *"depends on"*, *"unclear"*, *"may not be"*, *"appears to"*), the backend automatically downgrades `High` confidence to `Medium`.
- **Graceful Errors:** Only safe `userMessage` strings are sent to the browser—internal exceptions and environment variables are never leaked. Upstream rate limits (`429`) fail fast with a friendly retry message.

---

## 6. 🗂️ Waste Categories

BinWise classifies items into **5 main waste streams** and **33 subcategories**:

| # | Main Category | Bin / Drop-Off Guidance | Subcategories (33 total) |
| :-: | :--- | :--- | :--- |
| 1 | **Wet / Biodegradable Waste** | Green Compost Bin | Fruit peels, Vegetable scraps, Leftover food, Tea leaves, Coffee grounds, Eggshells, Garden leaves, Flowers *(8)* |
| 2 | **Dry Recyclable Waste** | Clean Recycling Bin | Paper, Newspaper, Cardboard, Plastic bottles, Metal cans, Aluminium foil, Glass bottles, Clean plastic containers *(8)* |
| 3 | **Dry Non-Recyclable / Residual Waste** | General / Residual Bin | Certain multilayer plastic wrappers, Contaminated packaging, Used tissues, Certain disposable packaging, Materials not accepted by local recycling facilities *(5)* |
| 4 | **E-Waste** | Dedicated E-Waste Drop-Off | Mobile phones, Chargers, Computers, Keyboards, Circuit boards, Electronic accessories, Small electronic appliances *(7)* |
| 5 | **Hazardous / Special Waste** | Hazardous Waste Collection | Batteries, Fluorescent lamps, Paint containers with residue, Chemical containers, Certain cleaning product containers *(5)* |

The **Explore Waste Items** directory organizes **70 searchable items** across 8 everyday sections:

| Section | Items |
| :--- | :---: |
| Kitchen Waste | 9 |
| Paper Waste | 9 |
| Plastic Waste | 9 |
| Metal Waste | 8 |
| Glass Waste | 8 |
| Electronic Waste | 9 |
| Hazardous and Special Waste | 9 |
| Textile Waste | 9 |

---

## 7. 💬 Smart Waste Assistant

Accessible from a floating button on **every page**, the **BinWise Assistant** drawer provides conversational waste-sorting support:

- Answers questions about which bin an item belongs in and **why**.
- Explains confusing everyday materials (such as chip packets, greasy pizza boxes, coated coffee cups, and tangled cables).
- Suggests practical reusable alternatives and everyday waste-reduction habits without inventing statistics.
- Asks follow-up questions when item details are ambiguous.
- Remembers the current **session conversation context** (up to 16 messages sent per request) and supports **New chat** reset.
- Responds in **English** or **Kannada (`ಕನ್ನಡ`)** based on the user's selected language toggle.
- Never recommends placing batteries, fluorescent lamps, or chemical containers into ordinary bins.

---

## 8. 🏫 Campus Mode

**Campus Mode** helps students and colleges practise practical waste segregation while reminding users that collection facilities vary by campus. It includes:

- **5 Campus Area Guides:**
  1. **Classroom** — paper, notebooks, pencils, cardboard, and stationery waste.
  2. **College Canteen** — food leftovers, fruit peels, disposable packaging, and beverage containers.
  3. **Computer Lab** — old keyboards, damaged electronic accessories, cables, and other e-waste.
  4. **Library** — old newspapers, paper waste, cardboard, and damaged books.
  5. **College Events** — food waste, decorations, plastic packaging, and disposable materials.
- Each area covers common waste types, the general waste category, practical segregation tips, and common student mistakes.
- **12 Green Campus Tips** for everyday waste reduction.
- **10-item Campus Waste Awareness Checklist** saved locally in the browser.
- **Campus Quick-Sort Quiz** featuring 10 common campus waste items.

---

## 9. 🏆 Waste Wise Challenge

An interactive educational quiz designed to reinforce sorting knowledge across topics including wet waste, dry recyclable waste, residual waste, e-waste, hazardous waste, recycling practices, and waste reduction:

- **3 Difficulty Levels:** `Beginner`, `Intermediate`, and `Advanced`.
- **15 Unique Questions:** 5 distinct multiple-choice questions per difficulty level (4 options each).
- **Interactive Flow:** One question at a time, immediate answer feedback, clear explanation for why the correct answer works, progress bar, final score summary, completion message, **Restart Quiz**, and level switching.

---

## 10. 📊 My Green Journey

A personal learning dashboard powered by browser `localStorage` (`binwise_journey_stats_v1`, `binwise_daily_actions_v1`, and `binwise_search_history_v1`):

- **Total items classified** across text searches and Explore Waste lookups.
- **Categories explored** (`X / 5` across the five main waste streams).
- **Most searched category**.
- **Learning progress bar** combining categories explored (50%), items classified up to 10 (30%), and completed daily actions up to 5 (20%).
- **Category distribution chart** rendered with lightweight CSS bars.
- **Weekly awareness activity** strip covering the last 7 calendar days.
- **Recently classified items** quick-repeat list.

> **Transparency Note:** Searching or classifying an item tracks your **learning and awareness** only—BinWise explicitly reminds users that it does not verify physical recycling or real-world waste reduction.

---

## 11. 🛠️ Technologies & Tools Used

| Layer | Technology / Package | Version (`package.json`) | Purpose |
| :--- | :--- | :---: | :--- |
| **Frontend UI** | React + React DOM | `^19.0.1` | Component-based single-page application |
| **Language** | TypeScript | `^7.0.2` | End-to-end static typing |
| **Styling** | Tailwind CSS + `@tailwindcss/vite` | `^4.3.3` | Utility-first styling, forest/sage/cream palette, High Contrast overrides |
| **Icons** | Lucide React | `^0.546.0` | Consistent vector UI icons |
| **Build Tool** | Vite + `@vitejs/plugin-react` | `^8.3.0` / `^6.1.1` | Development middleware & production bundling |
| **Backend Server** | Express | `^4.21.2` | API proxy routes, validation, rate limiting, and static serving |
| **AI SDK** | `@google/genai` | `^2.4.0` | Server-side Gemini Interactions API integration |
| **Environment** | `dotenv` | `^17.2.3` | Loading local server-side environment variables |
| **TS Runner** | `tsx` | `^4.21.0` | Running `server.ts` directly in development |

---

## 12. 📁 Project Folder Structure

```text
.
├── .env.example                 # Safe placeholder template for environment variables
├── .gitignore                   # Excludes node_modules, dist, .env*, and credential files
├── bun.lock                     # Dependency lockfile
├── index.html                   # HTML entry point & metadata
├── metadata.json                # Application metadata & server-side Gemini capability flag
├── package.json                 # Project scripts and dependencies
├── server.ts                    # Express server, API routes, validation, rate limiter & Vite setup
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite configuration & static asset copy plugin
├── server/
│   ├── assistant.ts             # Gemini chat assistant & decision-tree explanation handlers
│   └── gemini.ts                # Gemini text & image waste classification handlers
└── src/
    ├── App.tsx                  # Root layout, hash routing, shared state & floating assistant
    ├── index.css                # Tailwind v4 theme tokens & High Contrast CSS overrides
    ├── main.tsx                 # React entry wrapped with PreferencesProvider
    ├── assets/images/           # Hero, campus, and 5 category visual assets
    ├── contexts/
    │   └── PreferencesContext.tsx   # Language (en/kn) & High Contrast state persistence
    ├── i18n/
    │   └── translations.ts      # English & Kannada (ಕನ್ನಡ) UI translation dictionary
    ├── services/
    │   ├── classifyService.ts   # Frontend API client for classify, image, chat & decision routes
    │   └── storageService.ts    # Safe localStorage helpers (history, favourites, journey stats)
    ├── data/
    │   ├── campusData.ts        # 5 campus areas, 12 tips, 10-item checklist
    │   ├── challengeData.ts     # 15 unique quiz questions across 3 difficulty levels
    │   ├── ecoAlternatives.ts   # Bilingual reusable/low-waste alternative rules
    │   ├── exploreItems.ts      # 8 sections / 70 searchable waste directory items
    │   ├── learningContent.ts   # 10 daily actions, 6 confusion explainers, 6 learning cards
    │   ├── searchSuggestions.ts # 30-item search directory, material filters & typo matcher
    │   └── wasteData.ts         # 5 categories, 33 subcategories, 27 guide items & campus zones
    └── components/
        ├── AboutView.tsx
        ├── BinWiseLogo.tsx
        ├── CampusModeView.tsx
        ├── CategoryMeta.tsx
        ├── ClassificationCard.tsx
        ├── DailyGreenAction.tsx
        ├── DecisionTreeSection.tsx
        ├── ExploreItemsView.tsx
        ├── Footer.tsx
        ├── HomeView.tsx
        ├── ImageIdentifierSection.tsx
        ├── LearningHubSection.tsx
        ├── MyGreenJourney.tsx
        ├── Navbar.tsx
        ├── ResilientImage.tsx
        ├── SavedItemsSection.tsx
        ├── SmartSearchBar.tsx
        ├── WasteAssistantDrawer.tsx
        ├── WasteGuideView.tsx
        ├── WasteResultCard.tsx
        └── WasteWiseChallenge.tsx
```

---

## 13. 💻 Installation & Setup Instructions

### Prerequisites

- **Node.js** (v20+ recommended)
- **npm** or **bun**
- A valid **Google Gemini API key**

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/bhodank/Binwise-ai-waste-sorting.git
cd Binwise-ai-waste-sorting
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   *(Or `bun install` if using Bun.)*

3. **Configure environment variables**
   Copy `.env.example` to `.env` and add your Gemini API key (never commit `.env`):
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   This runs `tsx server.ts`, mounting Vite middleware alongside the Express API on `http://localhost:3000`.

### Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Express + Vite dev server via `tsx server.ts` on port `3000`. |
| `npm run build` | Builds the production frontend bundle into `dist/` using `vite build`. |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`). |
| `npm run preview` | Serves the built frontend with `vite preview` (static preview only; no `/api/*` routes). |
| `npm run clean` | Removes `dist` and `server.js`. |

---

## 14. 🔐 Gemini API Configuration

BinWise reads its API key strictly on the **server side** via `process.env.GEMINI_API_KEY`. It is never imported in `src/`, never prefixed with `VITE_`, and never exposed in the client bundle.

### Required Environment Variables (`.env.example`)

```env
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="MY_APP_URL"
```

- **Local Development:** Place your real key in a local `.env` file (already ignored by `.gitignore` via `.env*`).
- **Google AI Studio / Hosted Environments:** Set `GEMINI_API_KEY` via **Settings → Secrets** (or your host's environment-variable manager).
- **Important:** Never hardcode an API key in source code, `README.md`, or `.env.example`.

---

## 15. 📸 Screenshots

> Replace the placeholder paths below with real screenshots captured from your running app (for example, stored in a `docs/screenshots/` folder).

| View | Screenshot Placeholder |
| :--- | :--- |
| **Homepage & Smart Search** | `![BinWise Homepage](docs/screenshots/homepage.png)` |
| **AI Classification Result & Eco Alternatives** | `![Classification Result Card](docs/screenshots/classification-result.png)` |
| **Identify Waste from Image** | `![Image Identification](docs/screenshots/image-identification.png)` |
| **Floating AI Waste Assistant** | `![BinWise AI Assistant](docs/screenshots/ai-assistant.png)` |
| **Help Me Sort This Decision Tree** | `![Guided Decision Tree](docs/screenshots/decision-tree.png)` |
| **Explore Waste Items Directory** | `![Explore Waste Items](docs/screenshots/explore-waste.png)` |
| **My Green Journey Dashboard** | `![My Green Journey](docs/screenshots/my-green-journey.png)` |
| **Campus Mode & Waste Wise Challenge** | `![Campus Mode & Quiz](docs/screenshots/campus-and-quiz.png)` |

---

## 16. ⚠️ Limitations

- **No Formal Accuracy Benchmark:** Classification and image-recognition quality have not been quantitatively benchmarked on a labeled test dataset. All AI responses should be treated as guidance rather than guaranteed fact.
- **Local Rules Vary:** Curbside recycling, composting, and e-waste drop-off rules differ widely by city, campus, and facility; users should always verify local bin signage.
- **Visual Ambiguity:** Photos taken in low light, from awkward angles, or showing unmarked/coated/layered materials may require user confirmation or manual text lookup.
- **Browser-Local Storage Only:** Search history, favourites, daily green actions, checklist progress, language choice, and High Contrast settings are stored in browser `localStorage` and do **not** sync across devices or persist if browser data is cleared.
- **No Offline AI:** Live classification, image identification, assistant chat, and AI decision explanations require an active internet connection and a configured `GEMINI_API_KEY`.
- **Rate Limits:** Rapid consecutive requests can trigger temporary upstream Gemini API rate limits (`HTTP 429`), in which case BinWise asks the user to wait briefly and retry.
- **Partial Translation Coverage:** Navigation, hero, smart search, dashboard, assistant, decision tree, daily actions, learning hub, eco alternatives, and footer are translated in English and Kannada (`ಕನ್ನಡ`); some deeper reference data (such as individual static guide/explore/quiz entries) remains in English.
- **Production Runtime Note:** `package.json` defines `"start": "node server.ts"`, which relies on native Node.js TypeScript stripping support (or running via `tsx server.ts` on older Node versions).

---

## 17. 🚀 Future Enhancements

- Full Kannada (`ಕನ್ನಡ`) and additional regional-language coverage across **Explore Waste**, **Waste Guide**, **Campus Mode**, and **Waste Wise Challenge**.
- Optional user accounts and cloud sync (e.g., Firebase Auth & Firestore) for cross-device history, favourites, and learning progress.
- Location-aware municipal recycling lookup and interactive nearby e-waste / hazardous drop-off maps.
- Exportable **Campus Mode** printable bin posters and college sustainability reports.
- Progressive Web App (PWA) installability and offline access to static waste guides and quizzes.
- Automated test suite and structured evaluation dataset to measure classification consistency on tricky items.

---

## 18. 👤 Author & Acknowledgements

- ** Author: [BHODAN K](https://github.com/bhodank).
- **Acknowledgements:**
  - Powered by **Google Gemini** (`@google/genai`) for real-time text classification, image identification, conversational guidance, and decision-tree explanations.
  - Built with **React**, **Vite**, **Tailwind CSS**, **Express**, **TypeScript**, and **Lucide Icons**.
  - Designed to promote practical, honest, and accessible environmental waste segregation for students, households, and communities.
