# Chart Vacancy Finder — Futuristic Design & Functionality Plan

Live site: https://anubhav1211.github.io/chart-vacancy/ · Short link: https://tinyurl.com/chartvacancy
Siddhant: **sorted, neat, clear, bheed nahi** — bento tiles home par, tile dabane par sirf wahi section khulta hai.

## Wireframe (mobile-first)

```
┌──────────────────────────────────────────────┐
│ 🚂 Chart Vacancy    Alarm Train Seat TTE …  │  ← sticky top navigation
├──────────────────────────────────────────────┤
│  Chart ban gaya?                             │
│  KHALI BERTH abhi dekho        (neon)        │  ← hero (deep-blue gradient)
│  [ Train number ya station likho…  Khojo → ] │  ← prominent search bar
│  (⏰ Tatkal countdown) (🔔 Alarm) (🪑 Seat)  │  ← live-feel chips
│  🚄 ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─    │  ← animated train on track
├──────────────────────────────────────────────┤
│ ✨ Aapke liye (saved route / alarm sujhav)   │  ← personalisation (localStorage)
├───────────────────────┬──────────────────────┤
│ 🔔 Chart Alarm +      │ 🚂 Train dhundho     │  ← bento tiles (sorted)
│    Berth Chance       ├──────────────────────┤
│    (bada hero tile)   │ ⏰ Tatkal ● Live     │
│                       ├──────────┬───────────┤
│                       │ 🪑 Coach │ 🎫 TTE    │
├───────────────────────┴──────────┴───────────┤
│  Tile dabao → sirf wahi section khulega      │  ← declutter vyavhaar
│  [ Khula section: form / result / guide ]    │
├──────────────────────────────────────────────┤
│ ⚠️ Sach note (data seema, IRCTC booking)     │
└──────────────────────────────────────────────┘
   ( 🔔 Alarm  🚂 Train  🪑 Seat  Aur )   🤖 Sahayak
        floating pill nav            FAQ chat FAB

Desktop (≥1180px): baayein fixed "Quick Access" side panel,
beech mein wahi sorted column — bheed nahi badhti.
```

## Color palette

| Rang | Hex | Istemal |
|---|---|---|
| Deep navy | `#07182e` | Top bar, dark tile, pill nav |
| Trust blue | `#0b5cad` | Primary buttons, hero gradient shuruaat |
| Bright blue | `#0077e6` | Gradient beech, links |
| Neon cyan | `#00c2ff` | Gradient ant, focus ring, accents |
| Neon mint | `#00e5c7` | Hero headline, search button, progress |
| Page background | `#eef2f8` | Halka blue-grey, soft radial glow ke saath |
| Card white | `#ffffff` / glass `#ffffffd9` | Tiles, sections (halki blur) |
| Ink | `#0c1a2b` | Mukhya text |
| Muted grey | `#5b6b80` | Subtitle, sahayak text |
| Line | `#dbe4f0` | Border, divider |
| Success green | `#0a9d58` | Chart ready, sahi sanket |
| Star amber | `#ffb400` | Feedback rating |

## Fonts

- **Abhi:** system font stack (`system-ui, -apple-system, "Segoe UI", Roboto`) — zero download, sabse tez, Hindi/Devanagari har phone par saaf.
- **Sujhav (bhavishya):** headings ke liye *Plus Jakarta Sans* ya *Inter* (700/800), body ke liye *Inter*/*Noto Sans Devanagari* — sirf tab jab Hindi glyph coverage aur vajan (≤40 KB subset) pakka ho, warna system stack hi behtar hai.

## Animations & interactive features

- **Hero train:** CSS keyframe se train track par daudti hai (9s loop, halki) — bhaari video nahi.
- **Live feel:** Tatkal countdown har minute update, hero chip mein sync; "● Live" dot pulse animation; Chart Alarm countdown live.
- **Tiles/buttons:** hover par halka uthna (translateY −3px + gehri shadow), dabane par scale 0.98 — click ka turant ehsaas.
- **Section khulna:** fade + slide-up (0.25s), ek samay par ek hi section (declutter).
- **Progress:** Chart Alarm form mein 4-step progress bar, bharta hua neon rang, step label Hindi mein.
- **Chance meter:** gradient bar width transition ke saath.
- **FAQ sahayak:** floating 🤖 button, chat panel slide-in, quick-question chips, rule-based Hindi jawab (server/AI ka nakli daava nahi).
- **Reduced motion:** `prefers-reduced-motion` par saari animation/transition band.

## Functionality (plan ke 10 points)

1. **Color scheme** — blues/greys/neon palette upar; bento sorted structure waisa hi.
2. **Layout** — responsive; sticky top navigation; desktop par side quick-access panel; mobile par floating pill nav.
3. **Homepage** — prominent search bar (train number seedha search, station naam se sujhav), animated hero, live countdown chips.
4. **Interactive** — hover/click animation, smooth section transition, accordion guide.
5. **Functionality** — live tracking ke liye official NTES deep link (nakli live data nahi); date/time/class filter; rule-based Hindi FAQ chat widget.
6. **UX** — Chart Alarm form mein progress indicator; feedback section (star rating + sujhav, phone mein local save, WhatsApp se bhejo — nakli submit nahi).
7. **Futuristic** — personalisation: pichhli search/saved route/alarm se "Aapke liye" sujhav (localStorage, koi server tracking nahi). **AR seema:** web par asal AR platform view mumkin/bharosemand nahi, isliye coach position strip + seat diagram jaisa saaf visual card diya hai aur sach likha hai ki asal position display board se confirm karein.
8. **Accessibility (WCAG disha)** — gehra contrast text, 44px+ tap target, dikhne wala focus ring, aria-labels, keyboard Escape se chat band, reduced-motion samman.
9. **Performance** — ek hi HTML file, system fonts, data JSON alag files mein (PWA cache), halki CSS animation, koi bhaari library nahi.
10. **SEO/marketing** — title/description/keywords, canonical, Open Graph + Twitter card, WebApplication structured data (JSON-LD), WhatsApp/X/Facebook share buttons + link copy.

## Sach seemayein

- Khali berth aur booking hamesha IRCTC par; ye site raasta dikhati hai, scraping/nakli berth nahi.
- Train timing free open data se hai, purani ho sakti hai; running days nahi diye gaye.
- Berth chance anumaan hai, pakki berth chart par hi hoti hai.
- Coach composition (kitne coach, kis kram mein) data mein nahi — class ke hisab se aam sujhav, ticket wala code hi final.
