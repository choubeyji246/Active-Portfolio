# Ankit Choubey — Portfolio

A premium, dark-themed personal portfolio built with **React + Vite + Tailwind CSS**.

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Then open → **http://localhost:5173**

---

## 📦 Build for production

```bash
npm run build
npm run preview   # preview production build locally
```

---

## 📁 Project Structure

```
src/
├── assets/
│   ├── ankit.jpg           ← your photo
│   └── ankit_resume.pdf    ← your resume
├── components/
│   └── Navbar.jsx
├── sections/
│   ├── Hero.jsx
│   ├── Marquee.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Experience.jsx
│   ├── Projects.jsx
│   ├── Services.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── portfolioData.js    ← edit your skills, projects, experience here
├── hooks/
│   ├── useTypewriter.js
│   └── useScrollReveal.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## ✉️ EmailJS Setup (Contact Form)

To make the contact form actually send emails to your inbox:

1. Go to **https://www.emailjs.com** → create a free account
2. **Add Email Service** → connect your Gmail → copy the **Service ID**
3. **Create Email Template** → use these variables in the template body:
   ```
   From: {{from_name}} ({{from_email}})
   Company: {{company}}
   
   Message:
   {{message}}
   ```
   Copy the **Template ID**
4. Go to **Account → API Keys** → copy your **Public Key**
5. Open `src/sections/Contact.jsx` and replace:
   ```js
   const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // ← paste here
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // ← paste here
   const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // ← paste here
   ```

---

## 🌐 Deploy to Netlify

This repo is now ready for Netlify deployment.

1. Install the Netlify CLI if needed:
   ```bash
   npm install -g netlify-cli
   ```
   Or install it locally for this repo:
   ```bash
   npm install --save-dev netlify-cli
   ```
2. Log in to Netlify:
   ```bash
   netlify login
   ```
   If `netlify` is still not found, use the local package runner:
   ```bash
   npx netlify login
   ```
3. Deploy the site from the project root:
   ```bash
   netlify deploy --build
   ```
   Or with local install:
   ```bash
   npx netlify deploy --build
   ```
4. For production deployment:
   ```bash
   netlify deploy --prod --build
   ```
   Or with local install:
   ```bash
   npx netlify deploy --prod --build
   ```

Netlify will use `netlify.toml` and publish the generated `dist/` folder.

---

## 🌐 Deploy to Vercel (Free)

1. Push your project to GitHub
2. Go to **https://vercel.com** → Import your repo
3. Framework preset: **Vite**
4. Click Deploy — done! ✅

## 🌐 Deploy to Netlify (Free)

```bash
npm run build
```
Then drag the `dist/` folder to **https://app.netlify.com/drop**

---

## ✏️ Customization

| What to change | Where |
|---|---|
| Skills list | `src/data/portfolioData.js` → `skills` array |
| Projects | `src/data/portfolioData.js` → `projects` array |
| Experience | `src/data/portfolioData.js` → `experience` array |
| Social links | `src/sections/Contact.jsx` → `socials` array |
| GitHub/LinkedIn URLs in projects | `src/data/portfolioData.js` |
| Photo | Replace `src/assets/ankit.jpg` |
| Resume | Replace `src/assets/ankit_resume.pdf` |
| Colors / theme | `src/index.css` → `:root` variables |

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **DM Sans** + **DM Mono** + **Syne** (Google Fonts)
- **EmailJS** for contact form email delivery
- Pure CSS animations (no extra animation library needed)
- `IntersectionObserver` for scroll-reveal
