@echo off
cd /d "%~dp0"
if not exist .git (
  git init -b main
  git remote add origin https://github.com/Beamer520/plantcheck-site.git
)
git add -A
git commit -m "Update Plant Check website"
git push -u origin main
pause
