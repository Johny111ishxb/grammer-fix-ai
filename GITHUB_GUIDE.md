# GitHub Push Guide

## 1. Install Git
Download from: https://git-scm.com/download/win

## 2. Open Terminal in Project Folder
- Right-click in project folder
- Select "Git Bash Here" (or use Command Prompt)

## 3. Configure Git (First Time Only)
```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

## 4. Initialize Repository
```bash
git init
git add .
git commit -m "Initial commit: GrammarFix AI app"
```

## 5. Connect to GitHub
- Go to github.com
- Click "New Repository"
- Name it: `grammarfix-ai`
- Don't initialize with README (we already have files)
- Copy the repository URL

## 6. Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/grammarfix-ai.git
git branch -M main
git push -u origin main
```

## 7. For Future Updates
```bash
git add .
git commit -m "Your update message"
git push
```

## Alternative: GitHub Desktop
1. Download GitHub Desktop
2. File → Add Local Repository
3. Select your project folder
4. Publish to GitHub
