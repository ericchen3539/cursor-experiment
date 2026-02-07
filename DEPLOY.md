# Deploy Cursor Experiment

This is a static site (HTML + CSS + JS). Here are the easiest ways to deploy it:

---

## Option 1: Netlify Drop (fastest – no signup for quick test)

1. Go to **[app.netlify.com/drop](https://app.netlify.com/drop)**
2. Drag the entire `cursor-experiment` folder onto the page
3. Netlify will build and give you a live URL

---

## Option 2: Netlify + Git (recommended for updates)

1. Create a GitHub repo and push this project
2. Go to **[app.netlify.com](https://app.netlify.com)** and sign in with GitHub
3. Click **Add new site** → **Import an existing project**
4. Connect your GitHub repo
5. Set **Build command** to empty, **Publish directory** to `.` (or leave as root)
6. Deploy

---

## Option 3: Vercel

1. Go to **[vercel.com](https://vercel.com)** and sign in
2. Click **Add New** → **Project**
3. Import your GitHub repo (or upload the folder)
4. Vercel will auto-detect it as a static site
5. Deploy

---

## Option 4: GitHub Pages

1. Push this project to a GitHub repository
2. Go to **Settings** → **Pages**
3. Under **Source**, choose **Deploy from a branch**
4. Select the `main` branch and `/ (root)` folder
5. Save – your site will be at `https://<username>.github.io/<repo-name>/`

---

## What to deploy

Deploy these files/folders:

- `index.html`
- `styles.css`
- `script.js`

All paths are relative, so the structure must stay the same.
