# BriefIQ - GitHub Preparation Checklist

Before pushing to GitHub, verify all items below.

---

## Security & Secrets

- [ ] No `.env` files committed (check .gitignore)
- [ ] `.env.example` files present with placeholder values
- [ ] No API keys, secrets, or tokens in code comments
- [ ] No hardcoded sensitive strings in source files
- [ ] Run: `git status` and verify .env files are untracked
- [ ] Check `backend/.env` not in git: `git ls-files backend/.env`
- [ ] Check `frontend/.env` not in git: `git ls-files frontend/.env`

---

## Dependencies & Lock Files

### Backend
- [ ] `package.json` has correct dependencies
- [ ] `package-lock.json` committed
- [ ] No `node_modules/` in git
- [ ] Run: `npm install` works clean without warnings

### Frontend
- [ ] `package.json` has correct dependencies
- [ ] `package-lock.json` committed
- [ ] No `node_modules/` in git
- [ ] Run: `npm install` works clean without warnings

---

## Code Quality

### No Debug Code
- [ ] Remove `console.log()` statements (except minimal logging)
- [ ] Remove `console.error()` debug output
- [ ] Check backend for any test console statements
- [ ] Check frontend components for debugging code

### No TODO Comments
- [ ] Search for `TODO`, `FIXME`, `XXX`, `HACK` comments
- [ ] Either fix the issue or remove the comment
- [ ] If intentional, document in issue tracker instead

### Code Organization
- [ ] All imports organized (dependencies first, then local)
- [ ] No unused imports
- [ ] Consistent naming conventions (camelCase for JS/JSX)
- [ ] No commented-out blocks of code

---

## Project Files

### Root Level
- [ ] `README.md` present and updated
- [ ] `.gitignore` comprehensive:
  - [ ] `node_modules/`
  - [ ] `.env` files
  - [ ] `*.db` and `*.sqlite3`
  - [ ] Build artifacts (`dist/`, `build/`)
  - [ ] IDE files (`.vscode/`, `.idea/`)
  - [ ] OS files (`.DS_Store`, `Thumbs.db`)

### Backend
- [ ] `backend/README.md` or setup docs (optional)
- [ ] `backend/.env.example` with all required vars
- [ ] Database auto-initializes on first run
- [ ] No hardcoded file paths (use relative or env vars)

### Frontend
- [ ] `frontend/.env.example` with `VITE_API_URL`
- [ ] `frontend/index.html` has correct title: "BriefIQ - AI Meeting Intelligence"
- [ ] `frontend/public/` has favicon
- [ ] No hardcoded API URLs in code (use import.meta.env)

---

## Documentation

### README Content
- [ ] Project description (one-liner)
- [ ] Features list
- [ ] Tech stack mentioned
- [ ] Setup instructions included:
  - [ ] Clone repo
  - [ ] Install dependencies
  - [ ] Configure .env from .env.example
  - [ ] Run backend: `cd backend && npm run dev`
  - [ ] Run frontend: `cd frontend && npm run dev`
  - [ ] Visit `http://localhost:5173`
- [ ] Known limitations documented
- [ ] License included (if applicable)

### Optional: Setup Docs
- [ ] `SETUP.md` with detailed environment setup (optional)
- [ ] `TESTING.md` with QA checklist (created)

---

## Git Configuration

### Commits
- [ ] Clear, descriptive commit messages
- [ ] Recent commits follow conventional commit style (feat:, fix:, docs:)
- [ ] No merge commits with default messages

### Branches
- [ ] Working on `main` or `develop` branch
- [ ] All feature branches merged or cleaned up
- [ ] No stray branches left behind

### Remote
- [ ] Verify remote is correct: `git remote -v`
- [ ] Remote URL points to intended GitHub repo

---

## Build & Runtime

### Backend
- [ ] Starts without errors: `npm run dev`
- [ ] Listens on correct port (5001)
- [ ] Database auto-creates (meetings.db)
- [ ] CORS configured for frontend origin

### Frontend
- [ ] Builds successfully: `npm run build`
- [ ] Dev server runs: `npm run dev`
- [ ] API URL points to `http://localhost:5001/api`
- [ ] No build warnings

### Test Run
- [ ] Clone into temp directory
- [ ] Follow README setup instructions
- [ ] Test basic workflow: Register → Create Meeting → View → Delete
- [ ] Verify no "file not found" or "module not found" errors

---

## GitHub Specific

### Repository Settings (After Push)
- [ ] Repository visibility set correctly (public/private)
- [ ] Description filled in on GitHub
- [ ] Topic tags added: `react`, `node`, `express`, `sqlite`, `ai`, `saas`
- [ ] GitHub Pages disabled (unless you need it)

### Optional Enhancements
- [ ] Add GitHub Actions for CI/CD (optional)
- [ ] Add license file (MIT, Apache, etc.)
- [ ] Add CONTRIBUTING.md (if accepting PRs)
- [ ] Add CODE_OF_CONDUCT.md (if open source)

---

## Final Verification

### Run These Commands
```bash
# From root directory
git status                    # Should show nothing (all committed or ignored)
git log --oneline -5         # Shows recent commits
npm ls --depth=0             # Verify dependencies (if root has package.json)

# From backend
cd backend
npm ls --depth=0             # Check dependencies
npm run dev                  # Verify starts

# From frontend
cd ../frontend
npm ls --depth=0             # Check dependencies
npm run dev                  # Verify starts
npm run build                # Verify builds
```

### Verification Checklist
- [ ] No uncommitted changes: `git status` is clean
- [ ] No `node_modules` in git: `git ls-files | grep node_modules` returns nothing
- [ ] No .env files in git: `git ls-files | grep .env$` returns nothing
- [ ] All dependencies install clean: No errors in npm install
- [ ] Backend starts and listens on 5001
- [ ] Frontend starts on 5173
- [ ] Can register and login
- [ ] Can create, save, and delete meetings
- [ ] No console errors in browser DevTools

---

## Pre-Push Checklist

Before running `git push`:

- [ ] All work is committed
- [ ] Tested locally on different browser (Chrome, Safari, Firefox)
- [ ] README is complete and accurate
- [ ] No debug code or console statements
- [ ] .env files are NOT in git
- [ ] All dependencies committed (package-lock.json)
- [ ] License file included (if applicable)
- [ ] No sensitive data in any file

---

## Push to GitHub

```bash
# One-time setup (if not done)
git remote add origin https://github.com/yourusername/BriefIQ.git

# Push all commits
git push -u origin main

# Verify on GitHub
# - Check repo appears
# - Check files are visible
# - Check .env files are NOT visible
# - Check README renders properly
```

---

## Post-Push

- [ ] Repository appears on GitHub profile
- [ ] README renders correctly
- [ ] File tree shows expected structure
- [ ] No .env files visible
- [ ] Clone in fresh directory and verify setup works

---

## GitHub Portfolio Notes

For maximum impact on recruiters:

1. **Showcase**: This is a full-stack project with:
   - React + Vite frontend (modern setup)
   - Node.js + Express backend
   - SQLite database
   - Authentication (JWT)
   - OpenAI integration (with mock fallback)
   - Professional SaaS UI

2. **Highlight in README**:
   - Clean architecture
   - Real database integration
   - Error handling
   - Loading states
   - Professional UI/UX
   - Production-ready patterns

3. **Pinned Details**:
   - Repository description: "Full-stack AI meeting intelligence app with React, Node.js, and OpenAI integration"
   - Website link: (add if deployed)
   - Topics: react, node, express, sqlite, ai, saas

---

## Deployment (Optional, Later)

If you plan to deploy:
- [ ] Document environment variables for production
- [ ] Consider Vercel for frontend
- [ ] Consider Railway/Render for backend
- [ ] Set up proper database for production
- [ ] Configure API keys securely

**For now**: Focus on clean repository ready for code review and portfolio showcase.
