# CultureCoach — Africa-First Cultural & Multimedia Encyclopedia

**CultureCoach** is a frontend-only interactive cultural learning dashboard highlighting **all 54 sovereign African nations first** (plus 30 major countries worldwide — **84 nations total**), powered live by **6 free, zero-API-key, CORS-enabled public APIs**.

No backend, no API keys, no environment variables, and no accounts are required.

---

## Quick Start

Ensure you have **Node.js 18+** installed, then run:

```bash
npm install && npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

---

## Key Highlights

- **Safari OS Brand & Design System (Dark Default + Light Mode)**:
  - Aligned with the Safari OS specification (`#090909` dark canvas / `#f2ede0` light cream via `data-theme="light"`, `#a3323c` brick-red primary brand CTA, `#b08d42` gilt eyebrows, `#4a6da3` cobalt info states, opaque chrome header/footer, glass panels, **Kumbh Sans** body, **Alfa Slab One** display titles, and **JetBrains Mono** uppercase UI controls).
  - Full `prefers-reduced-motion` and `prefers-reduced-transparency` accessibility fallbacks.
- **Performance & Instant Preloading**:
  - **0ms Optimistic Country Header** rendered immediately from local metadata.
  - **Progressive Per-Section Streaming**: fast split single-row SPARQL queries and independent media streams render each card as soon as it resolves without blocking the page.
  - **2-Tier Cache + In-Flight Deduplication (`src/services/cache.js`)**: RAM + persistent `localStorage` (24h TTL), **hover/focus preloading** on country cards and neighbor tags, plus gentle **idle pre-warming** of African spotlight nations.
- **Africa First (All 54 Sovereign African Countries)**:
  - All 54 UN-recognized African nations are prioritized by default in both the Explorer Grid (with sub-region filters: *West Africa*, *East Africa*, *Central Africa*, *North Africa*, *Southern Africa*) and the top bilingual Searchable Dropdown.
  - Bilingual search works in **English and French** (e.g., `Sénégal`, `Côte d'Ivoire`, `Cameroun`, `Maroc`, `République démocratique du Congo`, `Éthiopie`).
  - Because every African nation is mapped, clicking **any bordering African country** jumps directly to its Culture Dashboard.
- **Rich Multimedia & Open Knowledge (6 Live Public APIs)**:
  1. **Wikidata SPARQL API (`src/services/sparql.js`)**: Official name (`P1448`), capital (`P36`), official & spoken languages (`P37`, `P2936`), currency (`P38`), population (`P1082`), area (`P2046`), motto (`P1451`), highest point (`P610`), demonym (`P1549`), national anthem + **playable anthem audio (`P51`)**, **spoken pronunciation audio (`P443`)**, flag (`P41`/`P163`), coat of arms (`P94`), founding date (`P571`), ethnic/cultural groups (`P172`), traditional dishes (`P495`), religions (`P3075`/`P140`/`Q66374263`), up to 6 UNESCO World Heritage Sites (`P1435 = Q9259`), and neighboring nations (`P47`).
  2. **Wikipedia Action API — EN & FR (`src/services/mediaApis.js`)**: Dedicated multi-chapter cultural essays (*Culture of…*, *Overview*, *History*, *Music*, *Cuisine*, *Society*) with a live **English / Français** reader toggle inside `CulturalTextsSection.jsx`.
  3. **Wikimedia Commons Video API (`VideoGallerySection.jsx`)**: Open-licensed HTML5-playable `.webm`/`.ogv` cultural documentaries, dances, festivals, markets, and heritage clips with poster thumbnails and a Theater lightbox player.
  4. **Wikimedia Commons Audio API (`AudioHubSection.jsx`)**: Playable traditional music, instruments, anthems, and native spoken language recordings (Lingua Libre).
  5. **Radio Browser API (`AudioHubSection.jsx`)**: Live streaming HTTPS local radio stations directly from cities across Africa and the world.
  6. **Wikimedia Commons Photo Gallery, Open Library API & World Bank API (`GalleryBooksSection.jsx`)**: Cultural photography lightbox, curated books on culture & history with covers, and World Bank geographic/region data with OpenStreetMap links.

---

## Project Structure

```text
CultureCoach/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── context/
    │   └── CultureContext.jsx
    ├── data/
    │   └── countries.js
    ├── services/
    │   ├── sparql.js
    │   └── mediaApis.js
    └── components/
        ├── CountrySelector.jsx
        ├── CountryDashboard.jsx
        ├── CulturalTextsSection.jsx
        ├── AudioHubSection.jsx
        ├── VideoGallerySection.jsx
        ├── GalleryBooksSection.jsx
        ├── FactCard.jsx
        ├── HeritageCard.jsx
        ├── LanguagesReligionCard.jsx
        ├── NationalSymbolsCard.jsx
        ├── NeighborsCard.jsx
        └── Skeletons.jsx
```
