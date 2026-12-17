# GEMINI.md — Quiet Space Website & Business Specification
> **Operational Partnership Rules:** All AI agents operating in this workspace (Antigravity CLI or Gemini CLI) must strictly adhere to the operational rules, pre-deployment summaries, and instant audit logging defined in [AGENTS.md](AGENTS.md).


## 1. Project Overview & Business Identity
- **Business Name:** Quiet Space (Home Organising, Decluttering & Property Staging)
- **Tagline:** *"Bring peace and beauty to your home and enjoy living in it."*
- **Founder & Specialist:** Magdalena ("Magda") Radzik
- **Client Contact Email:** `quietspace.chichester@gmail.com` (Custom domain Google Workspace active; email aliases in selection)
- **Client Contact Phone / WhatsApp:** `07455 020140`
- **Location & Reach:** Based in Chichester, West Sussex — serving West Sussex (Chichester, Worthing, Arundel, Bognor Regis, Littlehampton, Midhurst), Hampshire (Portsmouth, Southsea, Emsworth, Havant, Petersfield, Fareham), and South Surrey. UK-wide travel upon arrangement.
- **Primary Domain:** `yourquietspace.co.uk`
- **Staging / Fallback URL:** `https://lovefilm2018.github.io/quietspace/`
- **Core Value Proposition:** Helping busy individuals, families, and property owners transform cluttered, overwhelming spaces into serene, orderly, and sustainable environments. High aesthetic standard, zero judgement, empathetic and hands-on approach. High standards of cleanliness, reliability, and NHS-trained discretion.

---

## 2. Core Service Offerings & Pricing Architecture
1. **Full-Room Decluttering & Reorganisation:**
   - Kitchens, pantries, wardrobes, playrooms, living rooms, and home offices.
   - Categorisation, sorting, donation coordination, and tailored storage solutions.
2. **Move-In Organisation & Unpacking:**
   - Setting up intuitive systems and organized spaces immediately upon moving into a new home.
3. **Downsizing & Lifestyle Transitions:**
   - Gentle, structured decluttering for house moves, renovations, or life stage changes.
4. **Maintenance & Seasonal Refreshes:**
   - Scheduled tune-ups to keep systems functioning seamlessly.
5. **Property Staging (Rental & Sale Preparation):**
   - Surface decluttering, property styling using existing items, and photo-ready staging for estate agents, Airbnb, and rentals.
6. **Transparent Sessions & Pricing Model:**
   - **Short Session (3–5 Hours):** £135 – £225 (Targeted refresh: pantry, single wardrobe, linen closet, desk).
   - **Full Day Session (6–10 Hours):** £260 – £450 (Large rooms, whole kitchen, deep sort, complete overhaul).
   - **Property Staging:** From £160 – £450+ (hours-based).
   - **In-Person Assessment / Consultation:** £50 (deducted from invoice upon service booking; free photo/video review).
   - **Travel Policy:** Free within 15 miles of Chichester; 45p per mile thereafter. Nationwide available.

---

## 3. Brand Identity & UI/UX Aesthetic
- **Tone & Persona:** Calming, warm, minimalist, professional, welcoming, non-judgemental, and refined.
- **Visual Design Philosophy:** Japandi / Scandinavian warmth — airy layouts, generous whitespace, organic curves, and visual tranquility reflecting an organised home.
- **Colour Palette:**
  - **Soft Neutral / Off-White:** `#FDFBF7` / `#F8F6F0` (Warm linen background)
  - **Earthy Sand / Warm Taupe:** `#D8CAB8` / `#C4B5A5` (Subtle card borders and secondary accents)
  - **Muted Sage Green:** `#7D8C7A` / `#627260` (Primary interactive & nature accent)
  - **Deep Charcoal / Slate:** `#2C332D` / `#1E2420` (High-contrast typography)
  - **Muted Earth / Warm Grey:** `#6B7269` (Secondary text and metadata)
- **Typography:**
  - **Headings:** Modern elegant serif (e.g. *Playfair Display*, *Cormorant Garamond*, or *Fraunces*).
  - **Body & UI:** Clean, legible geometric sans-serif (e.g. *Plus Jakarta Sans*, *Inter*, or *Poppins*).
- **Key Visual Elements:**
  - Before & After transformation comparison sliders / interactive cards.
  - High-res photo gallery with category filter (Wardrobes, Kitchens, Living, Storage).
  - Founder story and portrait badge.
  - Transparent pricing packages and simple step-by-step process.

---

## 4. Technical Architecture & Tech Stack
- **Framework & Build:** React 19 + TypeScript + Vite + Tailwind CSS (Single-Page Application / SPA).
- **Routing:** `wouter` lightweight client-side router.
- **UI Components & Icons:** Lucide React, Radix UI primitives, and Framer Motion micro-interactions.
- **Forms & Lead Routing:** Formspree / Direct mailto enquiry routing to `quietspace.chichester@gmail.com` + WhatsApp direct trigger (`07455 020140`).
- **Hosting & CI/CD:** GitHub Pages / Cloudflare Pages with automated build workflows (`.github/workflows/deploy.yml`).

---

## 5. Website Page Structure & Blueprint (Client Redesign Alignment)
- **Primary Navigation:** `Home` | `About Me` | `Services & Prices` | `Contact`
- **Home (`/`):**
  - **Split Hero Section:** "Did you know?" Yale clutter research callout + "Less clutter. More calm." + `[Explore Services →]` button beside wardrobe hero photo.
  - **Service Tiles (3 columns):** Decluttering, Home Organising, and Property Staging cards linking directly to dedicated service routes.
- **About Me (`/about`):**
  - **Magda Bio & Philosophy:** 10-year experience across private homes, boutique hotels, offices, and NHS St Richard’s Hospital background.
  - **Visual Elements:** Kitchen portrait in arched frame, authentic handwritten "Magda" script signature, and decorative corner olive sprig.
  - **CTA:** Consultation booking callout.
- **Services & Prices (`/services`):**
  - **Service Category Tabs:** Quick-switch tabs for `Pricing`, `Home Organising`, `Decluttering`, and `Home Staging`.
  - **Session Pricing Cards:** Short Session (3–4 hrs, £120–£160), Full Day (6–10 hrs, £240–£400), and Property Staging (£160–£450+).
  - **"How it works" 3-Step Process:** 1. Consultation -> 2. Declutter & organise -> 3. Enjoy your space in arched container with olive badges and custom icons.
- **Dedicated Service Sub-Pages:**
  - **Home Organising (`/services/organising`):** Split hero with Scandinavian oak kitchen shelves + 5 lifestyle transition scenarios (moving home, renovation, outgrown toys, growing family, kitchen pantry systems) + laundry folding photo.
  - **Decluttering (`/services/decluttering`):** "When is it time to declutter?" 8-point leaf-bullet checklist, charity/Vinted rehoming callout, and serene bedroom wardrobe hero.
  - **Home Staging (`/services/staging`):** "When can home staging help?" 8-point checklist, property value proposition, and sofa styling hero photo.
- **Contact (`/contact`):**
  - **Mindfulness Reassurance:** "Your brain is very good at dealing with distractions..." / "A PRICELESS GIFT".
  - **Direct Client Channels:** Direct click-to-email (`quietspace.chichester@gmail.com`), tap-to-call / direct WhatsApp (`07455 020140`), Chichester base location.
  - **Visual:** Sun-drenched bedroom desk & cozy bed photo.
- **Gallery (`/gallery`):**
  - Accessible via footer; contains interactive before/after photo showcase and vertical transformation reels.

---

## 6. Digital Marketing & Local SEO Strategy
1. **Google Business Profile (GBP):** Setup and optimize "Quiet Space — Home Organising & Decluttering" in Worthing & West Sussex.
2. **Local SEO Targets:** *home organiser worthing*, *decluttering service sussex*, *professional organiser brighton*, *wardrobe declutter sussex*.
3. **Social Media Ecosystem:** Link official Instagram account for visual before/after showcase and reels.
4. **Client Asset Ingestion:** Shared Google Drive / cloud asset repository for Magda's project photography.

---

## 7. Operational Status & Roadmap (August 2026)
- [x] **Project Inception & Domain Selection:** Registered `yourquietspace.co.uk`, initial client briefing completed with Magda.
- [x] **Phase 1: Project Scaffolding & Cleanup:** Processed Manus starter package into a clean root Vite + React 19 + TypeScript + Tailwind workspace with zero proprietary dependencies.
- [x] **Phase 2: Asset Ingestion:** Ingested all 10 photography and branding assets into `public/images/` with flexible `assetUrl` base resolution.
- [x] **Phase 3: Core UI Development & Routing:** Built responsive Home, About, Services, Gallery, and dedicated Contact pages with Magda's canonical contact (`mada_7017@yahoo.com`), Worthing/Sussex regional coverage, and GitHub Pages SPA 404 redirection.
- [x] **Phase 4: GitHub Repository & Automated CI/CD:** Initialized repo at `https://github.com/lovefilm2018/quietspace.git` and configured GitHub Actions `.github/workflows/deploy.yml` for automated GitHub Pages builds on push to `main`.
- [x] **Phase 5: Logo Enhancement & Brand Typography:** Isolated high-res transparent logo artwork (zero speckles), created horizontal lockup with 100% full-width bold tagline (*"HOME ORGANISING & DECLUTTERING"*), and deployed responsive header sizing across desktop, tablet, and mobile.
- [x] **Phase 6: Mobile Web & Portrait Navigation Optimization:** Deployed sticky header with persistent horizontal mobile page tab bar (`Home`, `About`, `Services`, `Gallery`, `Contact`), active route highlighting, and touch-optimized navigation across portrait/landscape orientations.
- [x] **Phase 7: Authentic Client Media & Video Reel Ingestion:**
  - Ingested and color-graded Magda's preferred bio portrait (`Media/magda1.png` -> `magda-bio.webp`), styled with facial-focus framing (`object-position: center 20%`), warm linen highlight lift, and slate-sage ambient shadow balancing across the About and Home pages.
  - Automated color-grading pipeline (`tools/process_media.py`) applying the Quiet Space Japandi palette (`#f8f6f0` linen highlight, `#244d4f` slate shadow, muted saturation) to Sussex kitchen photos (`quiet-space-real-crockery.webp`, `quiet-space-real-glassware.webp`) and bio photography.
  - Encoded 3 vertical kitchen transformation videos and a unified 12s highlight reel (`public/videos/quiet-space-reel.mp4`).
  - Built and deployed interactive [`VideoReelShowcase.tsx`](file:///C:/Users/TotalBiz/Documents/QuietSpace/src/components/VideoReelShowcase.tsx) component to the Gallery page (`/gallery`) with seamless looping and tabbed scene navigation.
- [x] **Phase 8: Client Feedback Calibration & Pricing Integration:**
  - Pivoted base location to **Chichester, West Sussex** with regional footprint across West Sussex, Hampshire & South Surrey.
  - Ingested Magda's NHS St Richard’s Hospital background, 10-year experience across boutique hotels/private homes, and tagline (*"Bring peace and beauty to your home and enjoy living in it"*).
  - Built and deployed Property Staging service line and transparent Sessions & Pricing cards (£135–£225 short, £260–£450 full day, £160–£450+ staging, £50 consultation credit, 15mi free travel policy).
- [x] **Phase 9: Domain Verification & Google Workspace Provisioning:**
  - Client enrolled in Google Workspace for `yourquietspace.co.uk`.
  - DNS TXT record verified with Google; MX records migrated to Google Workspace Gmail.
  - Client currently selecting professional email aliases (e.g. `magda@yourquietspace.co.uk` or `hello@yourquietspace.co.uk`).
- [x] **Phase 10: Client Design System Rebuild & Page Alignment (November 2026):**
  - Processed Magda's complete design package across Pages 1–6 and 4 high-fidelity desktop mockups.
  - Rebuilt global header and footer with Japandi linen aesthetic, custom leaf flourishes, and updated nav: `Home`, `About Me`, `Services & Prices`, `Contact`.
  - Transformed Home page into a split-hero layout with the Yale University clutter research callout and 3 visual service cards (Decluttering, Home Organising, Property Staging).
  - Rebuilt About Me page with Magda's authentic kitchen portrait, NHS experience copy, transparent signature, and olive branch accent.
  - Implemented multi-service architecture with dedicated sub-routes: `/services/organising`, `/services/decluttering`, `/services/staging`, and updated `/services` pricing & 3-step "How it works" process.
  - Rebuilt Contact page with client's canonical email (`quietspace.chichester@gmail.com`) and phone/WhatsApp (`07455 020140`).
- [x] **Phase 11: Technical SEO Overhaul, Pre-Rendering, GSC & GBP Launch (November 2026):**
  - Completed Deep Research UK Local SEO & Marketing Blueprint and formatted client-ready Google Doc deliverable for Magda.
  - Implemented build-time static pre-rendering (`vite build --ssr` + `scripts/prerender.mjs`) across all 12 canonical trailing-slash routes, `robots.txt`, `sitemap.xml`, `404.html`, and `LocalBusiness`/`Person`/`OfferCatalog`/`BreadcrumbList`/`FAQPage` JSON-LD.
  - Added 4 high-ROI landing pages (`/services/move-in-unpacking/`, `/services/downsizing-bereavement/`, `/areas/hampshire/`, `/areas/south-surrey/`), homepage trust strip, WhatsApp photo-review CTAs, FAQ accordion, flexible "Areas Covered" travel copy, `Magdalena Radzik` founder SEO, and Google Tag (`GTM-T94KTW7C`).
  - Submitted `sitemap.xml` in Google Search Console (12 pages discovered) and prepared Google Business Profile (Chichester SAB, Services, Logo & Product JPG assets) awaiting Magda's video verification and Wednesday feedback.
- [x] **Phase 12: Instagram-Powered Gallery & Seedbox Daily Sync (December 2026):**
  - Connected Meta Graph API (`QUIETSPACE_META_APP_ID`, `QUIETSPACE_META_APP_SECRET`, `QUIETSPACE_IG_USER_ID`, non-expiring `QUIETSPACE_META_PAGE_TOKEN` stored in `/storage/config/.env`) via quiet bridge Facebook Page.
  - Built `scripts/sync_instagram.py` and `/storage/services/quietspace/daily_instagram_sync.sh` (cron `0 7 * * *`) to download new `@quietspace.organising` posts, optimise images to WebP (1080px + 480px thumb) and transcode videos via `ffmpeg` (720px max, CRF 29, faststart, 90s/25MB cap), verify `npm run build`, and push to `main` (triggering GitHub Pages deploy).
  - Rebuilt `/gallery/` (`Gallery.tsx` + `InstagramGrid.tsx`) in the `qs-redesign` Japandi aesthetic with full captions/hashtags, on-site video playback (`preload="none"`), accessible carousel/video lightbox, and added `Gallery` to primary navigation (`SiteShell.tsx`).

---

## Dual Launcher & Workspace Script Architecture
- **In-Workspace Storage:** All .bat launcher scripts are stored directly within this repository root folder (AGY_QuietSpace.bat, CLI_QuietSpace.bat).
- **Desktop Shortcut Model:** Desktop icons are Windows Shortcuts (.lnk) pointing directly to these in-workspace .bat files. This safeguards scripts against accidental desktop deletion and automatically includes them in daily Google Drive workspace backups.
- **Dual Launcher Suites:**
  - **AGY_QuietSpace.bat (Antigravity CLI):** Launches the full agentic AI coding assistant with --effort medium and multi-dir audit access.
  - **CLI_QuietSpace.bat (Gemini CLI):** Launches Gemini CLI (gemini-3.5-flash-lite) using project-isolated Google AI Studio API keys (GEMINI_API_KEY) for unlimited free-tier daily turns when AGY quota is on cooldown.
- **Standardized Pre-Launch Protocol:**
  1. UTF-8 code page enforcement (chcp 65001 > nul).
  2. Automatic upstream git synchronization (git pull --rebase --autostash).
  3. Operational audit logging to C:\Users\TotalBiz\Documents\AI_Usage_Audit\global_usage_audit.csv.
- **Launcher Modification Protocol:** When modifying launcher parameters, edit the .bat files located in the project's root folder; desktop shortcuts will immediately reflect the changes.

---

## 🛰️ GigaRapid Dedicated Seedbox & High-Compute Cluster Specification

### 1. Hardware & Network Profile (Enterprise Compute Node)
* **Compute Power:** 6+ dedicated vCores (3.35GHz base / up to 4.9GHz Turbo).
* **Network Throughput:** Shared **25 Gbps pipe** with **14TB monthly egress** (currently using <10%).
* **Storage Capacity:** ~3.9TB high-speed personal NVMe/SSD pool mounted on `/storage`.
* **Cost / Allocation:** Zero marginal cost (£0.00). Use as the primary compute offload destination.

### 2. Architectural Offload & Design Suggestion Rule
> **Rule for AI Agents:** When architecting, proposing, or implementing new features that require:
> 1. Continuous 24/7 background execution or high-frequency cron daemons
> 2. Heavy parallel web scraping (e.g. MealMind supermarket pricing, competitor analysis)
> 3. Large data processing, video/image transcoding, or bulk file ingestion
> 4. Multi-terabyte automated backups (`rclone` to Google Drive)
> 
> **Always proactively suggest utilizing the GigaRapid Seedbox Compute Cluster** rather than burning billable GCP Cloud Run / Lambda quotas or running heavy loads on Alex's local PC.

### 3. SSH Connectivity & Remote Execution
* **SSH Command:** `ssh -i ~/.ssh/gigarapid_key -p 34004 lovefilm2018@openssh-ubuntu-lovefilm2018.elektra.mygiga.cloud`
* **SSH Host Alias (Windows/PowerShell):** `ssh lovefilm-seedbox`
* **Authentication:** ED25519 Private Key (`~/.ssh/gigarapid_key` on local Windows machine).

### 4. Standard Seedbox Directory Schema
```text
/storage/
├── services/
│   └── telegram_gateway/               # 24/7 Telegram Operations Hub Daemon (@TotalBizAgyBot)
│       ├── bot.py                      # Main polling supervisor daemon
│       ├── topic_mappings.json         # Thread-to-project persistent mappings
│       ├── service_account.json        # Google Cloud IAM credentials (all projects)
│       ├── context/                    # Project context engines (*.md)
│       └── tools/                      # Project live tool scripts (*.py)
├── workspaces/                         # Mirrored Git repositories across all 7 projects
│   ├── DogField/
│   ├── TotalBizSupport/
│   ├── MealMind/
│   └── ...
└── .appdata/                           # Persistent app configurations & SQLite databases
    ├── homarr/
    ├── sonarr/
    └── radarr/
```

### 5. Telegram Daemon Supervisor & Reload Protocol
Whenever updating project tools (`tools/<project>.py`) or context (`context/<project>.md`):
```bash
ssh -i ~/.ssh/gigarapid_key -p 34004 lovefilm2018@openssh-ubuntu-lovefilm2018.elektra.mygiga.cloud "pkill -f '[b]ot.py'; nohup python3 /storage/services/telegram_gateway/bot.py >/storage/services/telegram_gateway/bot.log 2>&1 </dev/null & disown"
```
Verify running PID with: `ssh lovefilm-seedbox "pgrep -a -f 'bot.py'"`

---

## 7. Central Google Drive & Google Docs API Ecosystem Integration

### 1. Service Account & IAM Identity
* **Service Account Email:** `agy-search-console-agent@totalbiz-marketing-automation.iam.gserviceaccount.com`
* **GCP Project:** `totalbiz-marketing-automation` (Project ID: `682815206557`)
* **Credential Paths:**
  * Windows Local: `C:\Users\TotalBiz\Downloads\totalbiz-marketing-automation-2b864bf28d36.json`
  * Workspace Mirror: `C:\Users\TotalBiz\Documents\totalbizsupport\gsc-key.json`
  * Seedbox Linux: `/storage/services/telegram_gateway/service_account.json`

### 2. Enabled Google Cloud APIs
* Google Drive API (`drive.googleapis.com`)
* Google Docs API (`docs.googleapis.com`)
* Google Search Console & GA4 Data APIs

### 3. Google Drive Scope & Permissions
* **Root Shared Folder:** The entire parent `TotalBiz` folder in Google Drive (owned by `totalbizsupport@gmail.com`) is shared directly with the Service Account with full **Editor** permissions.
* **Inherited Access:** The `QuietSpace` subfolder inherits full Editor access.
* **Operational Capabilities:** Any project agent can programmatically inspect Drive folders, read client intake forms/consultation notes, and create/populate/format clean Google Docs and Google Sheets directly in Google Drive using `googleapiclient.discovery.build` in Python.

