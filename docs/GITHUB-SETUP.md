# Publishing this repository to GitHub (step by step)

## Option A – GitHub website (no git knowledge needed)
1. Unzip `angular-22-learning.zip`.
2. Go to <https://github.com/new>, name it `angular-22-learning`, keep it **empty** (no README), click **Create repository**.
3. Click **uploading an existing file**, drag the **contents** of the unzipped folder (including the hidden `.github` and `.gitignore`), and click **Commit changes**.

## Option B – Git command line (recommended)
```bash
cd angular-22-learning
git init -b main
git add .
git commit -m "Initial commit: Angular 22 learning path"
git remote add origin https://github.com/<your-username>/angular-22-learning.git
git push -u origin main
```

## Make it look professional
- Repo **Settings → General**: add a description and topics: `angular`, `angular22`, `signals`, `typescript`, `learning`.
- **Settings → Pages**: optional – publish the capstone app (see lesson 14).
- Pin the repo on your profile.
- Tick the progress boxes in `README.md` as you finish each lesson and commit - your history becomes your learning diary.
- Use **GitHub Discussions** for questions and **Issues** for corrections.

## Working with the lessons
```bash
npm i -g @angular/cli          # Angular 22
ng new my-playground --style=scss --ssr=false
./scripts/apply-lesson.sh 04 my-playground   # copies lesson code into the app
cd my-playground && ng serve
```
