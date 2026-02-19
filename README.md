# Sohan Jerripothula — Personal Website

A dark, moody personal portfolio built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js 18+ installed ([download here](https://nodejs.org))

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✏️ How to Customize

### Your Photo
1. Drop your photo into the `public/` folder (e.g. `public/photo.jpg`)
2. Open `components/Hero.tsx`
3. Find the comment `TO ADD YOUR PHOTO` and replace the placeholder div with:
```tsx
<Image
  src="/photo.JPG"
  alt="Sohan Jerripothula"
  fill
  className="object-cover object-top"
  style={{ filter: 'grayscale(20%) contrast(1.05)' }}
/>
```

### Your Bio
- Edit the `<p>` tag inside `components/Hero.tsx`

### Your Projects
- Open `data/projects.ts` and edit the array — title, description, tag, and link for each card
- Set `featured: true` on one project to make it span two columns

### Your Contact Links
- Open `data/contact.ts` and update your email, LinkedIn, Twitter, etc.

### Site Metadata (SEO)
- Open `app/layout.tsx` and update the `metadata` object with your real description and social URLs

---

## 📁 Project Structure

```
sohan-portfolio/
├── app/
│   ├── layout.tsx        ← Fonts, metadata, root HTML
│   ├── page.tsx          ← Page composition (imports all sections)
│   └── globals.css       ← Global styles, CSS variables, animations
├── components/
│   ├── Nav.tsx           ← Fixed top navigation
│   ├── Hero.tsx          ← Hero section (photo + bio)
│   ├── Projects.tsx      ← Projects grid
│   ├── Contact.tsx       ← Contact links
│   ├── Footer.tsx        ← Footer
│   ├── CustomCursor.tsx  ← Gold cursor effect (client component)
│   └── ScrollReveal.tsx  ← Scroll-triggered fade-up animations
├── data/
│   ├── projects.ts       ← ✏️ Edit your projects here
│   └── contact.ts        ← ✏️ Edit your contact links here
├── public/               ← Drop your photo here
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

---

## 🌐 Deploying to Vercel (Recommended — Free)

Vercel is made by the Next.js team. Deploys in 2 minutes.

1. Push this project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"** → select your repo
4. Leave all settings as default → click **"Deploy"**
5. Your site is live at `https://your-project.vercel.app`

Every time you push to `main`, Vercel will auto-redeploy. 🎉

### Custom Domain
In Vercel's dashboard → your project → **Domains** → add your domain (e.g. `sohan.com`).

---

## 🌐 Alternative: Deploy to Netlify

1. Run `npm run build` locally
2. Go to [netlify.com](https://netlify.com) → **"Add new site"** → **"Deploy manually"**
3. Drag and drop the `.next/` folder

Or connect your GitHub repo for auto-deploys (same as Vercel).

---

## 🛠 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |
