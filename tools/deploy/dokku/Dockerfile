# Optional future pilot only. Build from the repository root after npm run build.
# Require an explicitly reviewed digest; this file is not used by production CI.
ARG STATIC_SERVER_IMAGE
FROM ${STATIC_SERVER_IMAGE}
COPY dist/ /srv/
COPY tools/deploy/dokku/Caddyfile /etc/caddy/Caddyfile
USER 65532:65532
EXPOSE 8080
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
