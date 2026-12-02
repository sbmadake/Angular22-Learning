# Lesson 14 – Build, Deploy & Upgrade

## Theory
- `ng build` → optimised bundles in `dist/<app>/browser`.
- **Environments**: use `InjectionToken` + config or `fileReplacements` for per-environment values.
- **Deploy targets**: GitHub Pages, Netlify, Vercel, Firebase Hosting, Docker/nginx, or a Node server when using SSR.
- **CI/CD**: build + test on every push.

### Upgrading to Angular 22
```bash
git checkout -b upgrade-22
ng update @angular/core@22 @angular/cli@22
```
Checklist:
1. Move to **Node 22+** (Node 20 dropped) and **TypeScript 6**.
2. Run migrations, review the flagged spots – do not assume a clean upgrade.
3. `OnPush` is now default: existing components keep their behaviour via the migration (`Eager` where needed); remove `Eager` gradually.
4. Check HttpClient behaviour now that Fetch is the default backend.
5. Signal Forms moved from experimental to stable – update imports/names if you used v21 previews.
6. Use <https://angular.dev/update-guide> for the exact steps from your version.

## Practical – GitHub Pages deploy
```bash
ng build --base-href /my-repo-name/
```
Use `code/deploy-pages.yml` – copy it into your app repo's `.github/workflows/`. Enable **Settings → Pages → Source: GitHub Actions**.

For single-page-app routing on Pages, copy `index.html` to `404.html` after the build (the workflow does this).

## Exercises
1. Deploy the capstone to GitHub Pages.
2. Add the `ng test` step to the workflow and make the deploy depend on it.
3. Practise `ng update` on an old v20 sample app.

## Quiz
1. Why does Pages need a `404.html` copy? *(client-side routes would 404 otherwise)*
2. What does `--base-href` do? *(sets the URL prefix for assets/routes)*
