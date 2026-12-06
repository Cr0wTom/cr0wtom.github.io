# Cr0w's Place

Edit pages in `content/` and keep downloads and images in `static/`. The `hello-friend-ng` theme is included under `themes/`.

Assign work posts one or more `work-types` in their front matter. The Work archive lists posts from `content/projects/` and disclosures from `content/cves/`.

Use Hugo Extended 0.125.0 to preview changes with `hugo server` or build the site locally with `hugo --environment production --minify --gc`.

GitHub Actions builds and publishes the site to `cr0wsplace.com` after each push to `master`. The workflow also runs manually from the Actions tab. Local build output goes to `public/`.

`data/legacy_redirects.toml` keeps older links working. For a page that moves, add its previous path and its new destination there.
