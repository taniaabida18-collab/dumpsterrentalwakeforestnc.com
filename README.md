# Dumpster Pros Wake Forest

Static website for https://dumpsterrentalwakeforestnc.com, published by Cloudflare from the `main` branch.

Cloudflare Workers Builds deploys it with `npx wrangler deploy`, using `wrangler.jsonc`. There is no build step.

When `assets/css/style.css` or `assets/js/main.js` changes, raise the `?v=` number in the HTML files.
