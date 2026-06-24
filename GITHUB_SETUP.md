# Push to GitHub - Quick Start

## 1. Initialize Git (One-Time)

```bash
cd /Users/adi/meeting-notes-ai
git init
git add .
git commit -m "Initial commit: BriefIQ - Full-stack AI meeting intelligence app"
```

## 2. Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `BriefIQ` (or your choice)
3. Description: `Full-stack AI meeting intelligence app. Transform transcripts into summaries, decisions, and action items with OpenAI integration.`
4. Visibility: **Public** (for portfolio)
5. **Do NOT** initialize with README/gitignore/.gitattributes (we have them locally)
6. Click "Create repository"

## 3. Connect & Push

After creating repo on GitHub, you'll see instructions. Run these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/BriefIQ.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## 4. Verify

- [ ] Go to your GitHub repo URL
- [ ] Verify files appear correctly
- [ ] Verify `.env` files are NOT visible
- [ ] README renders properly
- [ ] Add repository link to your GitHub profile/resume

---

## Before Pushing - Final Checklist

Run these commands from the project root:

```bash
# Check git status is clean
git status

# Verify .env files not tracked
git ls-files | grep -E "\.env$|\.env\." || echo "✓ .env files ignored"

# Verify node_modules not tracked
git ls-files | grep node_modules || echo "✓ node_modules ignored"

# Count commits (should be 1 at first)
git log --oneline | wc -l
```

### Expected Output
- `git status` → nothing to commit, working tree clean
- No lines from `grep .env`
- No lines from `grep node_modules`
- `git log` → 1 commit

---

## If You Already Have a GitHub Repo

1. Get the repo URL from GitHub (Clone button → HTTPS)
2. Use that in the `git remote add origin` command above

---

## After Pushing

### Update Your GitHub Profile
1. Go to your GitHub profile
2. Add BriefIQ to your pinned repositories (if showing repos)
3. Update README with portfolio link

### Verify Locally
```bash
# Clone into a temp directory to verify setup works
cd /tmp
git clone https://github.com/YOUR_USERNAME/BriefIQ.git
cd BriefIQ
cat README.md                          # Check it looks good
cat backend/.env.example               # Verify placeholders, not secrets
cat frontend/.env.example              # Verify correct port 5001
cd backend && npm install && npm run dev  # Test backend starts
# In another terminal:
cd frontend && npm install && npm run dev # Test frontend starts
# Try login → create meeting → save (basic smoke test)
```

---

## GitHub URL for Portfolio

Once pushed, your repository URL will be:
```
https://github.com/YOUR_USERNAME/BriefIQ
```

Add this to:
- LinkedIn profile
- Resume (Projects section)
- Portfolio website
- Cover letters for job applications

---

## Optional: Add GitHub Topics

After pushing:
1. Go to your repo on GitHub
2. Click "⚙️ Settings" (top right of repo)
3. Scroll to "Topics"
4. Add: `react`, `node`, `express`, `sqlite`, `ai`, `saas`, `fullstack`
5. Save

This makes your project easier to find and shows you work with modern tech stack.

---

## Optional: Add Deployment Badge (Later)

If you deploy the app (Vercel for frontend, Railway for backend):
Add to README:
```markdown
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/BriefIQ)
```

But for now, focus on clean local repo and code quality.

---

## Questions?

If git commands don't work:
1. Ensure git is installed: `git --version`
2. Verify in correct directory: `pwd` should show `/Users/adi/meeting-notes-ai`
3. Check .gitignore exists: `cat .gitignore`
4. Try each command one at a time, see which fails

All files are ready - your code is clean and portfolio-ready! 🎉
