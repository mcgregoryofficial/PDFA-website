# Deploying to Vercel — copy-and-paste steps

Your Vercel account (`mcgregorygregory0902@gmail.com`, Hobby plan) is connected and ready. I
have **not** deployed anything to it. These are the commands to do it yourself. Run them in
PowerShell, in the folder where you unzipped `pdfa-website`.

Each block is one command. Run them one at a time and paste any error back to me.

## 1. Check Node.js is installed

```powershell
node --version
```

You need v18.17 or newer. If that command is not recognised, install the LTS version from
https://nodejs.org first, then close and reopen PowerShell.

## 2. Go into the project folder

```powershell
cd pdfa-website
```

## 3. Install the dependencies

```powershell
npm install
```

This takes a minute or two and creates a `node_modules` folder. It is normal for it to print
warnings.

## 4. Run the site on your own machine first

```powershell
npm run dev
```

Open http://localhost:3000 in your browser. Press `Ctrl` + `C` in PowerShell to stop it.

## 5. Install the Vercel command-line tool

```powershell
npm install -g vercel
```

## 6. Log in to Vercel

```powershell
vercel login
```

Choose "Continue with Email", enter `mcgregorygregory0902@gmail.com`, then click the link in the
email Vercel sends you.

## 7. Deploy a private preview

```powershell
vercel
```

It will ask a few questions. The answers:

- *Set up and deploy?* → **Y**
- *Which scope?* → your own account
- *Link to existing project?* → **N**
- *Project name?* → press Enter to accept `pdfa-website`
- *In which directory is your code located?* → press Enter for `./`
- *Want to modify these settings?* → **N**

When it finishes it prints a URL ending in `.vercel.app`. **That is your link** — free, and the
one to send to anyone reviewing the site. Search engines are blocked from indexing it by
`src/app/robots.ts` until you decide to launch publicly.

## 8. Later, when PDFA approves a public launch

Only after every blocking item on the `/readiness` page is cleared:

```powershell
vercel --prod
```

## Environment variables

None are needed. The site is fully static and the contact form runs in the visitor's browser,
so there is nothing to configure and nothing to pay for. See `FREE-SETUP.md`.

## If you would rather use GitHub

1. Create a new **private** repository at https://github.com/new, named `pdfa-website`.
2. In PowerShell, inside the project folder:

```powershell
git init
```

```powershell
git add .
```

```powershell
git commit -m "PDFA website, phase 1"
```

```powershell
git branch -M main
```

Then replace `YOUR-USERNAME` below with your GitHub username:

```powershell
git remote add origin https://github.com/YOUR-USERNAME/pdfa-website.git
```

```powershell
git push -u origin main
```

3. Go to https://vercel.com/new, import the repository, and press Deploy. Every push after that
   deploys automatically.

`.gitignore` already excludes `node_modules`, `.next`, `out` and `.env.local`, so no secrets and
no large folders get committed.
