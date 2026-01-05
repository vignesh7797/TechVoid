# Installation Guide

Complete step-by-step guide to install and set up TechVoid template.

---

## 📋 Table of Contents

1. [System Requirements](#system-requirements)
2. [Installation Steps](#installation-steps)
3. [Verify Installation](#verify-installation)
4. [Common Issues](#common-issues)
5. [Next Steps](#next-steps)

---

## 💻 System Requirements

### Required Software

| Software | Minimum Version | Recommended | Download Link |
|----------|----------------|-------------|---------------|
| Node.js | 18.x | 20.x or later | [nodejs.org](https://nodejs.org/) |
| npm | 9.x | 10.x or later | Included with Node.js |
| Code Editor | Any | VS Code | [code.visualstudio.com](https://code.visualstudio.com/) |

### Operating Systems
- ✅ Windows 10/11
- ✅ macOS 11.x or later
- ✅ Linux (Ubuntu 20.04+, Debian, etc.)

### Hardware Requirements
- **RAM:** 4GB minimum, 8GB recommended
- **Storage:** 500MB free space
- **Processor:** Any modern CPU (2015 or newer)

---

## 🚀 Installation Steps

### Step 1: Check Node.js Installation

Open your terminal/command prompt and verify Node.js is installed:

```bash
node --version
# Should show v18.x.x or higher

npm --version
# Should show 9.x.x or higher
```

**If not installed:**
1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Install the LTS (Long Term Support) version
3. Restart your terminal
4. Verify installation with commands above

---

### Step 2: Extract Template Files

1. Locate your downloaded `techvoid-template.zip` file
2. Extract the archive to your desired location

**Windows:**
```powershell
# Right-click the ZIP file → Extract All
# Or use Command Prompt:
tar -xf techvoid-template.zip
cd TechVoid
```

**macOS/Linux:**
```bash
unzip techvoid-template.zip
cd TechVoid
```

---

### Step 3: Install Dependencies

Navigate to the template directory and install all required packages:

```bash
# Using npm (recommended)
npm install

# Using yarn (if you prefer)
yarn install

# Using pnpm (if you prefer)
pnpm install
```

**This will install:**
- Next.js framework
- React libraries
- Tailwind CSS
- Framer Motion
- TypeScript
- All other dependencies

**Installation time:** Typically 2-5 minutes depending on your internet speed.

---

### Step 4: Start Development Server

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

**You should see:**
```
   ▲ Next.js 15.5.9
   - Local:        http://localhost:3000
   - Environments: .env.local

 ✓ Starting...
 ✓ Ready in 2.3s
```

---

### Step 5: Open in Browser

Open your web browser and navigate to:

```
http://localhost:3000
```

**You should see:**
- TechVoid homepage (Modern variant)
- Functional navigation menu
- Language selector (EN, ES, FR, DE, PT)
- Theme toggle (Light/Dark)

---

## ✅ Verify Installation

### Checklist

- [ ] Development server starts without errors
- [ ] Homepage loads at `http://localhost:3000`
- [ ] Navigation menu works
- [ ] Can switch between design variants
- [ ] Language selector changes content
- [ ] Dark/Light mode toggle works
- [ ] All pages are accessible
- [ ] No console errors in browser DevTools

### Test All Features

#### 1. Test Design Variants
Navigate to different home variants:
- `http://localhost:3000` - Modern
- `http://localhost:3000/home-futuristic` - Futuristic
- `http://localhost:3000/home-corporate` - Corporate
- `http://localhost:3000/home-creative` - Creative

#### 2. Test All Pages
Navigate through:
- `/about` - About page (all variants)
- `/services` - Services page (all variants)
- `/solutions` - Solutions page (all variants)
- `/blog` - Blog page (all variants)
- `/contact` - Contact page (all variants)

#### 3. Test Languages
Click language selector and verify content changes:
- 🇬🇧 English
- 🇪🇸 Spanish
- 🇫🇷 French
- 🇩🇪 German
- 🇵🇹 Portuguese

#### 4. Test Dark Mode
Click the sun/moon icon to toggle between:
- ☀️ Light mode
- 🌙 Dark mode

---

## 🐛 Common Issues & Solutions

### Issue 1: "Command not found: node"

**Problem:** Node.js is not installed or not in PATH

**Solution:**
1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal
3. Try again

---

### Issue 2: "npm ERR! EACCES: permission denied"

**Problem:** Permission issues (common on macOS/Linux)

**Solution:**
```bash
# Don't use sudo! Instead, fix npm permissions:
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Then try npm install again
npm install
```

---

### Issue 3: Port 3000 Already in Use

**Problem:** Another application is using port 3000

**Solution:**
```bash
# Option 1: Kill the process using port 3000
# macOS/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Option 2: Use a different port
npm run dev -- -p 3001
```

---

### Issue 4: Module Not Found Errors

**Problem:** Dependencies not properly installed

**Solution:**
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install

# Restart dev server
npm run dev
```

---

### Issue 5: Slow Installation

**Problem:** Slow internet or npm registry issues

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install

# Or use a different registry
npm config set registry https://registry.npmjs.org/
npm install
```

---

### Issue 6: TypeScript Errors

**Problem:** TypeScript compilation errors

**Solution:**
```bash
# Delete .next folder
rm -rf .next

# Restart development server
npm run dev
```

---

## 🏗️ Build for Production

Once installation is verified and you're ready to deploy:

```bash
# Build optimized production bundle
npm run build

# This will:
# - Optimize all code
# - Generate static pages
# - Create production build in .next folder

# Test production build locally
npm start
# Opens at http://localhost:3000
```

**Build output should show:**
```
Route (app)                              Size     First Load JS
┌ ○ /                                    5.2 kB         98 kB
├ ○ /about                               4.8 kB         95 kB
├ ○ /about-corporate                     4.8 kB         95 kB
├ ○ /about-creative                      4.8 kB         95 kB
├ ○ /about-futuristic                    4.8 kB         95 kB
└ ○ [... and 19 more routes]

○  (Static)  prerendered as static content
```

---

## 🔍 Troubleshooting Tips

### Enable Verbose Logging

```bash
# Run with verbose output
npm run dev --verbose
```

### Check Browser Console

1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests

### Clear Browser Cache

Sometimes cached files cause issues:
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"

---

## 📁 Important Files & Folders

After installation, your structure should look like:

```
TechVoid/
├── node_modules/          # Installed packages (auto-generated)
├── .next/                 # Build output (auto-generated)
├── src/                   # Source code
├── public/                # Static files
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── next.config.ts         # Next.js configuration
└── README.md              # This file
```

**Never modify:**
- `node_modules/` - Will be regenerated
- `.next/` - Will be regenerated on build
- `package-lock.json` - Managed by npm

---

## ⚙️ Configuration Files

### package.json
Contains all dependencies and scripts. Don't modify unless adding new packages.

### tsconfig.json
TypeScript configuration. Usually doesn't need changes.

### tailwind.config.ts
Tailwind CSS customization. Modify to change colors, spacing, etc.

### next.config.ts
Next.js settings. Usually doesn't need changes.

---

## 🎯 Next Steps

After successful installation:

1. **Read the [User Manual](./USER_MANUAL.md)**
   - Understand all features
   - Learn navigation system
   - Explore design variants

2. **Check [Customization Guide](./CUSTOMIZATION_GUIDE.md)**
   - Change colors and branding
   - Modify content
   - Add your own images

3. **Review [Tech Stack](./TECH_STACK.md)**
   - Understand technologies used
   - Learn project structure
   - Explore component architecture

4. **Start Customizing!**
   - Update content for your business
   - Change colors to match your brand
   - Add your logo and images

---

## 💡 Pro Tips

### Use VS Code Extensions

Recommended extensions for better development experience:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-typescript-next"
  ]
}
```

### Enable Auto-Save

In VS Code: File → Auto Save ✓

### Use Git for Version Control

```bash
git init
git add .
git commit -m "Initial commit - TechVoid template"
```

---

## 📞 Need Help?

If you encounter issues not covered here:

1. Check the [User Manual](./USER_MANUAL.md)
2. Review [Common Issues](#common-issues) section
3. Contact support: support@techvoid-template.com

---

## ✅ Installation Complete!

You're now ready to start customizing TechVoid for your project. Happy coding! 🚀

**Next:** [User Manual](./USER_MANUAL.md) → Learn all features
