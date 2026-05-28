# N7 Modern Banking Landing Page

A high-fidelity, pixel-accurate recreation of the premium **N7 Modern Banking** Figma landing page design. Built using React, Vite, Tailwind CSS v4, and Framer Motion.

## 🚀 Technology Stack

- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS v4 (using the `@tailwindcss/vite` plugin configuration)
- **Animations**: Framer Motion for smooth transitions and scrolling marquees
- **Icons**: Lucide Icons & Custom vector inline SVGs
- **Build System**: Vite / Rolldown

---

## 📂 Project Structure

```bash
src/
 ├── assets/          # Image and graphic illustrations (hero_woman.png, etc.)
 ├── components/      # Modular React page segments
 │    ├── Navbar.jsx
 │    ├── HeroSection.jsx
 │    ├── SolutionsSection.jsx
 │    ├── CoreBankingSection.jsx
 │    ├── FeaturesSection.jsx
 │    ├── PaperlessBanner.jsx
 │    ├── ScrollingTicker.jsx
 │    ├── DigitalBankingSection.jsx
 │    ├── CaseStudiesSection.jsx
 │    └── Footer.jsx
 ├── pages/           # High-level layouts
 │    └── Home.jsx
 ├── styles/          # Styling themes and tokens
 │    └── global.css
 ├── App.jsx          # Entry page routing
 └── main.jsx         # DOM Mounting & stylesheet import
```

---

## 🛠️ Local Setup & Running

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Local Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your web browser.

3. **Production Build Compilation**:
   ```bash
   npm run build
   ```

---

## 📦 Deployment Instructions

### 1. Deploying to GitHub

To store the project on GitHub:

1. **Initialize Git Repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: N7 Modern Banking Landing Page"
   ```

2. **Create a Repository on GitHub** and copy the repository URL.

3. **Link to GitHub and Push**:
   ```bash
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git branch -M main
   git push -u origin main
   ```

---

### 2. Deploying to Vercel

Vercel detects Vite applications automatically out-of-the-box. You can deploy it using either the **Vercel Web Dashboard** or the **Vercel CLI**.

#### Option A: Via Vercel Web Dashboard (Recommended)
1. Go to [Vercel](https://vercel.com/) and log in.
2. Click **Add New** -> **Project**.
3. Import your GitHub repository.
4. Keep the default build settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.

#### Option B: Via Vercel CLI
1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Log in and deploy from your project directory:
   ```bash
   vercel
   ```
3. Follow the CLI prompts. To deploy to production:
   ```bash
   vercel --prod
   ```
