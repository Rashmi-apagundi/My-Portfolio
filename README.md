# A Rashmi — Portfolio

Premium minimal portfolio website built with Next.js 14, TypeScript, Tailwind CSS and Framer Motion.

## Design

- **Aesthetic**: Editorial luxury minimal — inspired by Apple designer portfolios and elite AI engineer showcases
- **Colors**: Warm ivory background (#FAFAF7) · Dark ink text (#202020) · Muted sage green accent (#8A9E85)
- **Fonts**: Cormorant Garamond (display headings) · DM Sans (body text)
- **Animations**: Subtle fade-up scroll reveals via Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Customisation

### Update social links
Edit `src/components/Connect.tsx` and `src/components/Sidebar.tsx`:
```ts
// In Sidebar.tsx — NAV array, CONNECT group
{ label: 'GitHub',   href: 'https://github.com/YOUR_USERNAME',     external: true }
{ label: 'LinkedIn', href: 'https://linkedin.com/in/YOUR_PROFILE', external: true }
{ label: 'Email',    href: 'mailto:YOUR_EMAIL',                    external: true }
```

### Add a profile photo
Replace the initials avatar in `src/components/Sidebar.tsx`:
```tsx
{/* Replace this: */}
<div className="w-10 h-10 rounded-full bg-sage-faint ...">
  <span className="font-display text-[18px] text-sage">R</span>
</div>

{/* With this: */}
<Image src="/profile.jpg" alt="A Rashmi" width={40} height={40} className="w-10 h-10 rounded-full object-cover" />
```
Then place your photo at `public/profile.jpg`.

### Add project screenshots
Replace the CSS visual placeholders in `src/components/Projects.tsx` with actual `<Image />` components pointing to screenshots in `/public`.

### Add real blog posts
Replace the `COMING_SOON_POSTS` array in `src/components/Blog.tsx` with actual post data and link to a blog or Medium.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx     — fonts, metadata
│   ├── page.tsx       — page composition
│   └── globals.css    — CSS variables, base styles
├── components/
│   ├── Sidebar.tsx    — fixed left panel + mobile nav
│   ├── Hero.tsx       — full-screen intro
│   ├── About.tsx      — bio + exploring + stats
│   ├── Projects.tsx   — case-study project blocks
│   ├── Blog.tsx       — writing section
│   ├── Skills.tsx     — skill groups
│   ├── Achievements.tsx — timeline
│   └── Connect.tsx    — social links + footer
└── lib/
    └── utils.ts       — cn() helper
```

## Tech Stack

| Tool           | Version |
|----------------|---------|
| Next.js        | 14.2.5  |
| React          | 18      |
| TypeScript     | 5       |
| Tailwind CSS   | 3.4     |
| Framer Motion  | 11      |
