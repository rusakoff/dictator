# Production deployment

GitHub Actions builds and type-checks every push to `main`. The same workflow can run manually from `main`. It publishes the build to `dictator.bot` and checks the complete static artifact before publishing, then verifies the live home, Studio, blog index, all published articles, sitemap, robots, original covers and responsive variants against the build output.

Caddy serves `/srv/dictator.bot/deploy/current` and redirects `www.dictator.bot` to the canonical domain. The production `/etc/caddy/Caddyfile` imports `/etc/caddy/dictator.bot.Caddyfile`, installed from the Caddyfile in this directory.

The job uses the `DICTATOR_DEPLOY_SSH_KEY` repository secret. Its public key belongs to `dictator-deploy` on the server and is restricted to the root-owned `/usr/local/libexec/dictator-bot-deploy` receiver. The receiver accepts a release archive for `deploy <commit-sha>`, then atomically switches `current`. It keeps the active build and two previous builds.

For rollback, pause the deploy workflow and atomically repoint `/srv/dictator.bot/deploy/current` to a previous directory in `releases`. Verify `/` and `/studio/` over HTTPS. Caddy picks up the new target without a configuration reload.

## Eleventy build contract

`npm run build` runs Vite first and Eleventy second; the resulting `dist/` contains the app, blog, both original and responsive images, and the single sitemap. The archive and receiver protocol are unchanged. No Node or Eleventy runtime is needed on the server. Keep the current Caddy root, TLS, redirects and atomic release rollback. Verify the blog and sitemap alongside the app when rolling back.

See [the evidence and Dokku assessment](DOKKU_ASSESSMENT.md) for what was checked, the unverified host inventory, an isolated future pilot, optional pilot files and rollback conditions. The pilot files are not used by this workflow.
