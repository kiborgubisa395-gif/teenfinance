# Publishing TeenFinance with GitHub Pages

GitHub Pages can serve the static export of this project. Data remains in each visitor's browser.

1. Create a GitHub repository for the project. A free GitHub Pages site requires a public repository.
2. From the project root run:
   `npm.cmd run build:pages -- YOUR_GITHUB_USERNAME REPOSITORY_NAME`
3. Commit and push the project and generated `docs/` files to the repository.
4. In repository Settings → Pages, choose Deploy from a branch, the main branch and /docs.
5. Open the URL shown in Pages. Updates require rebuilding docs and pushing again.

The build script uses the repository name to set the URL prefix. For a repository named
YOUR_GITHUB_USERNAME.github.io, the site is published at the root of that domain.
The existing docs/architecture.md is retained when exporting. Old generated assets may remain
in docs after subsequent builds; review them before publishing.

A public URL can be opened immediately after deployment. Search engines may take time to index
it and do not guarantee a result for the name TeenFinance. You can submit the sitemap in Google
Search Console after verifying ownership.
