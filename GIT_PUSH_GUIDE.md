# How to Push ashlaaro Flight System to GitHub

## Step-by-Step Guide

### Step 1: Navigate to Your Project Directory

```bash
cd "C:\Users\laasy\OneDrive\Desktop\Laasya\VSCODE\flight-scheduling-system"
```

### Step 2: Initialize Git Repository (if not already done)

```bash
git init
```

### Step 3: Add All Files to Git

```bash
git add .
```

### Step 4: Create Your First Commit

```bash
git commit -m "Initial commit: ashlaaro Flight Scheduling System with modern UI"
```

### Step 5: Create Repository on GitHub

1. Go to https://github.com
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Repository name: `ashlaaro-flight-system` (or any name you prefer)
5. Description: "Modern flight scheduling system with MySQL and automated seat management"
6. Select **Public** or **Private**
7. **DON'T** check "Initialize with README" (we already have files)
8. Click **"Create repository"**

### Step 6: Connect Your Local Repository to GitHub

After creating the repo on GitHub, you'll see commands. Copy the repository URL and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Replace:
- `YOUR_USERNAME` with your GitHub username
- `YOUR_REPO_NAME` with your repository name (e.g., `ashlaaro-flight-system`)

**Example:**
```bash
git remote add origin https://github.com/laasy/ashlaaro-flight-system.git
```

### Step 7: Rename Default Branch to 'main' (if needed)

```bash
git branch -M main
```

### Step 8: Push Your Code to GitHub

```bash
git push -u origin main
```

You'll be prompted for your GitHub username and password/token.

---

## 🔐 GitHub Authentication (Important!)

GitHub no longer accepts passwords. You need to use a **Personal Access Token**.

### How to Create a Personal Access Token:

1. Go to GitHub → Settings → Developer settings
2. Click **"Personal access tokens"** → **"Tokens (classic)"**
3. Click **"Generate new token"**
4. Give it a note: "ashlaaro-flight-system"
5. Select scopes: Check **"repo"** (gives full control of private repositories)
6. Click **"Generate token"**
7. **COPY THE TOKEN IMMEDIATELY** (you won't see it again!)
8. Use this token as your password when pushing

---

## Alternative: Using SSH (Recommended for Security)

### Step 1: Generate SSH Key

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

Press Enter to accept default file location. Optionally set a passphrase.

### Step 2: Add SSH Key to GitHub

```bash
cat ~/.ssh/id_ed25519.pub
```

Copy the output and go to:
- GitHub → Settings → SSH and GPG keys
- Click **"New SSH key"**
- Paste your key
- Click **"Add SSH key"**

### Step 3: Add SSH Remote

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Step 4: Push

```bash
git push -u origin main
```

---

## 📋 Quick Reference Commands

### Check Status
```bash
git status
```

### See Changes
```bash
git diff
```

### Add Specific Files
```bash
git add filename.js
git add frontend/
```

### Commit Changes
```bash
git commit -m "Description of changes"
```

### Push Updates
```bash
git push origin main
```

### Pull Latest Changes
```bash
git pull origin main
```

### View Commit History
```bash
git log
```

### Create New Branch
```bash
git checkout -b feature-branch-name
```

### Switch Branches
```bash
git checkout main
```

---

## ⚠️ Important Notes

### Before Pushing

1. **Check .gitignore** - Make sure sensitive files are not tracked:
   - `.env` file (contains database password)
   - `node_modules/` folder
   - Any API keys or secrets

2. **Create .env.example** - Include it so others know what environment variables are needed

3. **Review Files** - Check what will be committed:
   ```bash
   git status
   git diff
   ```

---

## 🚀 Publishing Updates

After making changes:

```bash
# 1. Check status
git status

# 2. Add changes
git add .

# 3. Commit with message
git commit -m "Brief description of changes"

# 4. Push to GitHub
git push origin main
```

---

## 📁 What Gets Pushed

✅ **Included:**
- All source code files
- Configuration files
- Database schema
- Documentation (README.md)
- Frontend and backend files

❌ **Excluded (by .gitignore):**
- `node_modules/` (install with npm install)
- `.env` (sensitive credentials)
- Log files
- System files (.DS_Store, Thumbs.db)

---

## 🎯 Repository Information

### Suggested Repository Details

- **Name:** `ashlaaro-flight-system`
- **Description:** "Modern flight scheduling system with MySQL, automated seat management, and beautiful gradient UI"
- **Topics:** `nodejs`, `express`, `mysql`, `javascript`, `flight-booking`, `database-management`
- **License:** MIT (optional)

### README for GitHub

The project already has a comprehensive README.md with:
- Installation instructions
- Usage guide
- API endpoints
- Database schema
- Technology stack

---

## ✅ Verification

After pushing, verify your repository:

1. Go to your GitHub repository
2. You should see all your files
3. Check that .env is NOT there
4. Check that node_modules is NOT there

---

## 🆘 Troubleshooting

### "Permission denied" error
- Use Personal Access Token instead of password

### "Failed to push"
- Check internet connection
- Verify remote URL: `git remote -v`
- Try: `git push -u origin main --force` (⚠️ Use carefully)

### Files not showing
- Check .gitignore
- Make sure files were added: `git add .`
- Check git status: `git status`

### Want to start fresh?
```bash
rm -rf .git
git init
git add .
git commit -m "Fresh start"
```

---

## 📝 Example Session

```bash
# Navigate to project
cd C:\Users\laasy\OneDrive\Desktop\Laasya\VSCODE\flight-scheduling-system

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: ashlaaro Flight System with modern UI"

# Add remote (replace with your actual URL)
git remote add origin https://github.com/YOUR_USERNAME/ashlaaro-flight-system.git

# Push to GitHub
git push -u origin main
```

---

**That's it! Your ashlaaro Flight System is now on GitHub! 🚀**

