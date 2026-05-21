# Deployment Checklist

## 1. GitHub

1. Create a new GitHub repository, for example `anohito-yohou`.
2. Push this local repository to GitHub.
3. Keep the repository public if you want easier sharing, or private if you prefer controlled development.

Commands after creating the GitHub repository:

```bash
git remote add origin https://github.com/YOUR_NAME/anohito-yohou.git
git branch -M main
git push -u origin main
```

## 2. Vercel

1. Open https://vercel.com/new
2. Import the GitHub repository.
3. Framework Preset: Next.js
4. Build Command: `npm run build`
5. Install Command: `npm install`
6. Output Directory: leave empty/default
7. Deploy

## 3. After Deployment

Update `metadataBase` in `app/layout.tsx` from:

```ts
https://anohito-yohou.vercel.app
```

to the actual production URL.

Then redeploy.

## 4. Launch QA

- Open the production URL on mobile.
- Start diagnosis from the CTA.
- Answer all 5 questions.
- Confirm the omikuji draw screen appears.
- Open the result page.
- Tap share and confirm the feedback text changes.
- Paste the copied share text somewhere safe to verify it.
- Share the homepage URL in LINE/X/Instagram DM and check the preview image.
