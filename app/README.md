# Olanipekun Obaloluwa - Portfolio Website

## Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [VS Code](https://code.visualstudio.com/)

---

## VS Code PowerShell Commands

### Step 1: Open VS Code in the project folder
```powershell
# Navigate to the project folder (change path to where you extracted the files)
cd C:\Users\YourName\Downloads\portfolio

# Open VS Code
code .
```

### Step 2: Install Dependencies
```powershell
# Make sure you're in the project root folder
npm install
```

### Step 3: Start Development Server
```powershell
# Start the development server (auto-reload on changes)
npm run dev
```
The site will be available at: **http://localhost:5173**

### Step 4: Build for Production
```powershell
# Create a production build
npm run build
```

### Step 5: Preview Production Build
```powershell
# Preview the production build locally
npm run preview
```

---

## Hosting from Your PC (Local Network)

### Option A: Using Vite Preview (Recommended)
```powershell
# Build first
npm run build

# Start preview server on all network interfaces
npx vite preview --host 0.0.0.0 --port 3000
```
Access from other devices on your network using your PC's IP address: **http://YOUR_IP:3000**

### Option B: Using Live Server (VS Code Extension)
```powershell
# Install live-server globally
npm install -g live-server

# Navigate to dist folder and serve
cd dist
live-server --port=3000 --host=0.0.0.0
```

### Option C: Using Python (if installed)
```powershell
# Navigate to dist folder
cd dist

# Python 3
python -m http.server 3000

# Python 2 (if applicable)
python -m SimpleHTTPServer 3000
```

### Option D: Using Node.js http-server
```powershell
# Install http-server globally
npm install -g http-server

# Navigate to dist folder
cd dist

# Start server
http-server -p 3000 --cors
```

---

## Find Your IP Address (for local network access)
```powershell
# Windows PowerShell
ipconfig

# Look for "IPv4 Address" under your active network adapter
```

---

## Project Structure
```
portfolio/
├── public/
│   └── images/          # All project screenshots
├── src/
│   ├── sections/        # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Expertise.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── components/      # Reusable components
│   ├── App.tsx          # Main app
│   └── main.tsx         # Entry point
├── dist/                # Production build (generated)
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Tech Stack
- **React** + TypeScript
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **shadcn/ui** (UI components)
- **Lucide React** (icons)

---

## Customization

### To update projects:
Edit `src/sections/Projects.tsx` and add/modify the projects array.

### To update contact links:
Edit `src/sections/Contact.tsx` and `src/sections/Footer.tsx`.

### To update colors:
Edit `tailwind.config.js` and `src/index.css`.

---

## Deployed Links
All projects featured in this portfolio:

| Project | Live Site | GitHub |
|---------|-----------|--------|
| Savory Bites Restaurant | [Live](https://resturant-website-three-beta.vercel.app/) | [Code](https://github.com/jviszy/Resturant-website) |
| Admin Dashboard | [Live](https://admin-dashboard-navy-kappa-42.vercel.app/) | [Code](https://github.com/jviszy/admin-dashboard) |
| Abuja Prime | [Live](https://abujaprime.vercel.app/) | N/A (Built on phone) |
| Business Website | [Live](https://business-website-ruddy-theta.vercel.app/) | [Code](https://github.com/jviszy/Business-Website) |
| Luxe Estates | [Live](https://luxe-estates-weld.vercel.app/) | [Code](https://github.com/jviszy/luxe-estates) |
| Barbershop Site | [Live](https://babershop-site.vercel.app/) | [Code](https://github.com/jviszy/babershop-site) |
| Healthcare ML Model | N/A | [Code](https://github.com/jviszy/Healthcare-Model-DTS) |

---

## Contact Icons
- **Gmail Icon** -> Opens Gmail compose with your email
- **WhatsApp Icon** -> Opens WhatsApp chat
- **LinkedIn Icon** -> Opens LinkedIn profile
- **GitHub Icon** -> Opens GitHub profile
