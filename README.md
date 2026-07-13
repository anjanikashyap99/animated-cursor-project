<div align="center">

![Cursorly banner](.github/banner.svg)

![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white&style=flat-square)
![Vite](https://img.shields.io/badge/Vite-Bundler-646cff?logo=vite&logoColor=white&style=flat-square)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-ff6fa5?logo=framer&logoColor=white&style=flat-square)
![License](https://img.shields.io/badge/license-MIT-4fe3c1?style=flat-square)

</div>

# Cursorly — Animated Cursor Kit (React + Vite)

Ek chhota React mini-project jisme website ke liye **5 alag animated custom
cursors** bane hain, sab ek hi live demo page par dikhte hain:

1. **Ring** — dot aage, ring peeche spring-lag ke saath follow karta hai
2. **Blob** — mouse speed ke hisaab se stretch/squash hone wala gooey circle
3. **Trail** — cursor ke peeche fade hote particles
4. **Magnetic** — crosshair jo buttons par lock hota hai, buttons cursor ki
   taraf khinchte hain
5. **Text** — cursor ek label pill ban jaata hai ("view", "open", etc.) jab
   tagged element par hover karo

Sab kuch `framer-motion` ke spring animations se bana hai, koi heavy library
nahi.

## Preview

<div align="center">
  <img src=".github/screenshot-hero.png" alt="Hero section with the cursor mode switcher" width="90%" />
  <br /><br />
  <img src=".github/screenshot-gallery.png" alt="Gallery section showing the text cursor style" width="90%" />
</div>

> *(Screenshots apne local `npm run dev` se le kar `.github/` folder me daal
> do — file names upar wale jaisi hi rakhna, ya README me path update kar
> lena.)*

## Project structure

```
src/
  components/
    CustomCursor.jsx      -> cursor engine (5 modes)
    CursorSwitcher.jsx     -> floating pill switcher UI
    MagneticButton.jsx     -> reusable magnetic button
  App.jsx                  -> showcase landing page
  App.css                  -> layout + cursor styles
  index.css                -> design tokens / global reset
```

## Kaise run karein (local machine par)

**Requirement:** Node.js 18+ installed hona chahiye ([nodejs.org](https://nodejs.org) se le sakte ho).

1. Zip ko extract karo aur folder ke andar terminal kholo:
   ```bash
   cd animated-cursor-project
   ```

2. Dependencies install karo:
   ```bash
   npm install
   ```

3. Dev server start karo:
   ```bash
   npm run dev
   ```

4. Terminal me jo URL print hoga (usually `http://localhost:5173`), usko
   browser me kholo. Mouse move karke dekho, aur upar diye "cursor.mode"
   switcher se style badal ke test karo.

5. Production build banani ho to:
   ```bash
   npm run build
   npm run preview   # build ko locally preview karne ke liye
   ```

> Note: Touch/mobile devices par custom cursor automatically off ho jaata
> hai aur normal native touch behaviour use hota hai — ye already handled
> hai code me (`pointer: coarse` check).

## Apne existing project me use karna ho to

1. `src/components/CustomCursor.jsx`, `CursorSwitcher.jsx`, aur
   `MagneticButton.jsx` — teeno files apne project me copy karo.
2. Sirf ek dependency install karo:
   ```bash
   npm install framer-motion
   ```
3. Apne root layout/App me ek baar mount karo:
   ```jsx
   <CustomCursor mode="ring" />
   ```
4. Jis bhi element par cursor react karna chahiye, usme
   `data-cursor="label"` attribute add kar do:
   ```jsx
   <button data-cursor="click me">Submit</button>
   ```

Bas itna hi — baaki animation engine khud handle kar leta hai.

## Tech used

- React 19
- Vite
- Framer Motion (spring physics for cursor movement)
- Plain CSS (no Tailwind, taaki file structure simple rahe)
