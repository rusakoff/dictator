# Production deployment

GitHub Actions builds and type-checks every push to `main`. The same workflow can run manually from `main`. It publishes the build to `dictator.bot` and verifies the live home and studio pages against the build output.

Caddy serves `/srv/dictator.bot/deploy/current` and redirects `www.dictator.bot` to the canonical domain. The production `/etc/caddy/Caddyfile` imports `/etc/caddy/dictator.bot.Caddyfile`, installed from the Caddyfile in this directory.

The job uses the `DICTATOR_DEPLOY_SSH_KEY` repository secret. Its public key belongs to `dictator-deploy` on the server and is restricted to the root-owned `/usr/local/libexec/dictator-bot-deploy` receiver. The receiver accepts a release archive for `deploy <commit-sha>`, then atomically switches `current`. It keeps the active build and two previous builds.

For rollback, pause the deploy workflow and atomically repoint `/srv/dictator.bot/deploy/current` to a previous directory in `releases`. Verify `/` and `/studio/` over HTTPS. Caddy picks up the new target without a configuration reload.
