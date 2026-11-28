# George Junior — Developer Portfolio

A responsive, accessible personal portfolio built with React, TypeScript, Vite, and Tailwind CSS. All portfolio copy, projects, skills, timelines, certifications, blog posts, and testimonials are centralized in a single data file for effortless updates.

## Folder Structure

```text
├── index.html                        # SEO meta, OpenGraph/Twitter tags, JSON-LD Person schema, Google Fonts
├── metadata.json                     # App metadata
├── package.json                      # Dependencies & scripts
├── public/
│   ├── assets/
│   │   └── George-Junior-CV.pdf      # Replace with your real PDF resume
│   ├── robots.txt                    # Search engine crawler rules
│   └── sitemap.xml                   # XML sitemap
└── src/
    ├── assets/images/                # Generated portfolio portrait & project screenshots
    ├── components/
    │   ├── AboutSection.tsx          # Story, quick facts, animated stat counters
    │   ├── BlogSection.tsx           # 3-column blog grid & article reader modal
    │   ├── CertificationsSection.tsx # Filterable credentials & certificate lightbox
    │   ├── ContactSection.tsx        # Validated contact form, WhatsApp link & optional map
    │   ├── CustomCursor.tsx          # Desktop pointer dot + ring (disabled on touch devices)
    │   ├── FloatingActions.tsx       # WhatsApp button & Back-to-top button
    │   ├── Footer.tsx                # Quick links, social icons & copyright
    │   ├── HeroSection.tsx           # H1, typing roles, CTAs, socials & framed portrait
    │   ├── Navbar.tsx                # Sticky navbar, active link indicator, dark/light toggle
    │   ├── Preloader.tsx             # Branded "GJ" loading fade-out
    │   ├── ProjectsSection.tsx       # Filterable 6-project grid & detail modal
    │   ├── Reveal.tsx                # IntersectionObserver scroll reveal wrapper
    │   ├── ServicesSection.tsx       # 5 services with "Get a Quote" pre-fill links
    │   ├── SkillsSection.tsx         # Technical & Professional tabs + animated bars
    │   ├── SocialIcons.tsx           # GitHub, Instagram, LinkedIn, X links
    │   ├── TestimonialsSection.tsx   # Autoplay & manual carousel
    │   ├── TimelineSections.tsx      # Education & Work Experience vertical timelines
    │   └── VisualPreview.tsx         # Image rendering + bespoke SVG fallbacks
    ├── data/
    │   └── portfolioData.ts          # <-- Edit ALL content here
    ├── hooks/
    │   ├── useReducedMotion.ts
    │   ├── useScrollSpy.ts
    │   └── useTheme.ts
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## How to Customize Content

1. **Edit Text, Projects, Skills, Certs, Blog, Testimonials**: Open `src/data/portfolioData.ts` and update the exported arrays/objects (`PERSONAL_INFO`, `ABOUT_DATA`, `TECHNICAL_SKILLS`, `PROFESSIONAL_SKILLS`, `PROJECTS`, `SERVICES`, `EDUCATION`, `EXPERIENCE`, `CERTIFICATIONS`, `BLOG_POSTS`, `TESTIMONIALS`).
2. **Replace Images**: Drop your own `.jpg`/`.png`/`.webp` screenshots into `src/assets/images/` (or `public/assets/`) and update the `image` path on any project, certification, blog post, testimonial, or `PERSONAL_INFO.portraitImage`.
3. **Replace CV**: Overwrite `public/assets/George-Junior-CV.pdf` with your actual PDF resume (keeping the exact filename).
4. **Wire Up Contact Form (Formspree)**:
   - Create a free form at [formspree.io](https://formspree.io) and copy your endpoint URL (e.g. `https://formspree.io/f/xyzabcde`).
   - Paste it into `PERSONAL_INFO.formspreeEndpoint` in `src/data/portfolioData.ts`.

## Deploy for Free

- **Netlify**: Push this repo to GitHub, connect it in Netlify, set Build command to `npm run build` and Publish directory to `dist`.
- **GitHub Pages**: Set `base: '/your-repo-name/'` in `vite.config.ts` (if deploying to a project subpath), run `npm run build`, and publish the `dist/` folder via GitHub Actions or `gh-pages`.

## Placeholder Checklist Before Going Live

- [ ] `[GITHUB_URL]`, `[INSTAGRAM_URL]`, `[LINKEDIN_URL]`, `[X_URL]` in `src/data/portfolioData.ts` and `index.html`
- [ ] `[MY_PHONE_NUMBER_WITH_COUNTRY_CODE]` in `src/data/portfolioData.ts` (digits only, e.g. `447700900123`)
- [ ] `[EMAIL]`, `[PHONE]`, `[LOCATION]` in `src/data/portfolioData.ts`
- [ ] `[FORMSPREE_ENDPOINT]` in `src/data/portfolioData.ts`
- [ ] `[GITHUB_REPO_URL]` and `[LIVE_URL]` for all 6 projects in `src/data/portfolioData.ts`
- [ ] `[SCHOOL/UNIVERSITY]`, `[COURSE]`, `[YEARS]` in `EDUCATION`
- [ ] `[COMPANY_NAME]`, `[DATES]` in `EXPERIENCE`
- [ ] `[ISSUING_INSTITUTION]`, `[TRAINING_CENTER]`, `[COMPETITION_OR_UNIVERSITY]` in `CERTIFICATIONS`
- [ ] Canonical URL & `sitemap.xml` domain (`https://georgejunior.dev/` -> your live domain)
- [ ] Replace `public/assets/George-Junior-CV.pdf` with your actual CV file
