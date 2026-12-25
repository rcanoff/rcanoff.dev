# rcanoff.dev

Roberto Canoff’s open-source project index: [ABridge](https://rcanoff.github.io/abridge/) and [tailcat-rust](https://rcanoff.github.io/tailcat-rust/).

Bun runs the TypeScript generator. The browser receives static HTML with inline SVG and CSS, no executable JavaScript, and no third-party requests. The diagrams respect reduced motion and can be paused from the header.

## Run locally

Use [Bun](https://bun.com/) 1.5.0. Only the optional type check needs development dependencies.

```sh
bun run dev    # http://127.0.0.1:3000 — refresh after editing
bun run build  # publish only dist/
bun install --frozen-lockfile && bun run check  # strict TypeScript check
```

Edit `src/projects.ts` to update the cards, structured data and `llms.txt` together. Diagrams live in `src/diagrams.ts`. When adding a project, also review the page description in `src/build.ts` and the social preview in `src/social.png`.

## Cloudflare Pages

Connect this repository, select the production branch, set `BUN_VERSION=1.5.0`, run `bun run build` and publish `dist`. Verify the Pages preview before attaching `rcanoff.dev` as a custom domain. Configure a Cloudflare redirect rule from `www.rcanoff.dev` to `https://rcanoff.dev`, preserving path and query string.

## License

The source code is [MIT licensed](LICENSE). The personal branding, favicon, social preview and original diagram artwork are excluded from the software license and remain © Roberto Canoff. Replace them when reusing the site.
