# CreaLink

CreaLink is a responsive front-end prototype for helping brands and creators record collaboration expectations in one place.

## Run locally
Open `index.html` in a modern browser. No build tools or package installation are required.

## Included
- Responsive overview dashboard
- Guided collaboration deal form
- Local deal list and status summary
- Creator discovery placeholder
- Basic analytics based on locally saved deals
- Light/dark appearance toggle

## Important limitations
This is a front-end demonstration. Deal records are stored in the current browser using local storage; they are not synced to a server. Authentication, cloud database, real creator discovery, notifications, payments, legal contract review and electronic signatures are not implemented. Creator cards are illustrative examples, not real listings. Analytics are calculated from local demo records only.

## GitHub upload (PowerShell)
Run these commands from this folder:

```powershell
git init
git add -A
git commit -m "Initial CreaLink prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If `origin` already exists, update it instead:

```powershell
git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
