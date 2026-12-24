# remix-kbn

`@remix-kbn`-scoped utility packages for [remix](https://github.com/remix-run/remix), published to [JSR](https://jsr.io/@remix-kbn).

These were `@kuboon/remix-*` until the `@remix-kbn` scope existed. The `remix-` prefix went with the move, since the scope says it now — `@kuboon/remix-ssg` is `@remix-kbn/ssg`. Each old name carries a final release saying so and stays on JSR; nothing was unpublished, and each package's CHANGELOG records where its old series stopped. The exception is `ui-pinch-pan`: `@kuboon/remix-ui-pinch-pan` is archived on JSR with its only version yanked, so there is nothing to forward from and no release could be made under it — and nothing resolves to it either, so nothing breaks.

This is a [Deno workspace](https://docs.deno.com/runtime/fundamentals/workspaces/). Each package lives under `packages/` with its own `deno.json`.

## Packages

| Package                                                         | JSR                                                                                       | Description                                                                                                                            |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| [`apple-ui`](./packages/apple-ui)                               | [`@remix-kbn/apple-ui`](https://jsr.io/@remix-kbn/apple-ui)                               | Apple-style UI for `@remix-run/component`: a SwiftUI-like `TabView` that moves with the window                                         |
| [`assets-deno`](./packages/assets-deno)                         | [`@remix-kbn/assets-deno`](https://jsr.io/@remix-kbn/assets-deno)                         | JSR-capable on-demand asset server for `remix/fetch-router`                                                                            |
| [`daisyui`](./packages/daisyui)                                 | [`@remix-kbn/daisyui`](https://jsr.io/@remix-kbn/daisyui)                                 | daisyUI 5 for `@remix-run/component` without Tailwind: parts as `css()` mixins, one module per theme, Tailwind-style tokens            |
| [`data-table-d1`](./packages/data-table-d1)                     | [`@remix-kbn/data-table-d1`](https://jsr.io/@remix-kbn/data-table-d1)                     | Cloudflare D1 database for `@remix-run/data-table`, with a migration CLI replacing `remix db`                                          |
| [`data-table-sqlite-turso`](./packages/data-table-sqlite-turso) | [`@remix-kbn/data-table-sqlite-turso`](https://jsr.io/@remix-kbn/data-table-sqlite-turso) | Async Turso / libSQL database for `@remix-run/data-table`, with a migration CLI replacing `remix db`                                   |
| [`dragology`](./packages/dragology)                             | [`@remix-kbn/dragology`](https://jsr.io/@remix-kbn/dragology)                             | [Dragology](https://github.com/declarative-dragging/dragology)'s declarative SVG dragging, ported from React to `@remix-run/component` |
| [`helper-agent`](./packages/helper-agent)                       | [`@remix-kbn/helper-agent`](https://jsr.io/@remix-kbn/helper-agent)                       | In-page support chat for a `remix/fetch-router` app — route and agents; the panel is `@kuboon/chat-element`                            |
| [`mcp`](./packages/mcp)                                         | [`@remix-kbn/mcp`](https://jsr.io/@remix-kbn/mcp)                                         | Serve an MCP server from a `remix/fetch-router` route                                                                                  |
| [`ssg`](./packages/ssg)                                         | [`@remix-kbn/ssg`](https://jsr.io/@remix-kbn/ssg)                                         | Static site generation (prerender) for `remix/fetch-router`                                                                            |
| [`ui-pinch-pan`](./packages/ui-pinch-pan)                       | [`@remix-kbn/ui-pinch-pan`](https://jsr.io/@remix-kbn/ui-pinch-pan)                       | Pinch, pan and wheel as a `@remix-run/component` mixin — reading the gesture and running it, separately                                |
| [`web-push`](./packages/web-push)                               | [`@remix-kbn/web-push`](https://jsr.io/@remix-kbn/web-push)                               | Web Push for an app that sends its own: send, service worker and subscribe, sharing one message format                                 |

## Demo

[`demo/`](./demo) is one HTML page with live demos of the packages that run in the browser,
published at <https://kuboon.github.io/remix-kbn/>. `deno bundle` builds it into `dist/`, and
`.github/workflows/pages.yml` deploys it to GitHub Pages, with a preview for each PR.

```sh
deno task build
deno run -R --allow-net jsr:@std/http/file-server dist
```

## Claude Code plugins

`plugins/` holds Claude Code plugins whose skills document these packages, kept
next to the implementation they describe rather than in a separate skills repo.
[`kuboon/agent-plugins`](https://github.com/kuboon/agent-plugins) lists them in
its marketplace with a `git-subdir` source pointing back here, so a skill and the
package it documents change in the same commit.

| Plugin                                                           | Skill                                                                                                                                                                    |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`remix-db-migrations-deno`](./plugins/remix-db-migrations-deno) | Running `@remix-run/data-table` migrations from Deno — `remix db` for sqlite/postgres/mysql, and this repo's `@remix-kbn/data-table-sqlite-turso` CLI for Turso / libSQL |

```sh
claude plugin marketplace add kuboon/agent-plugins
claude plugin install remix-db-migrations-deno@agent-plugins
```

## Development

```sh
deno task check   # type check every package
deno task test    # run all tests
deno fmt          # format
deno lint         # lint
```

## Releasing

Publishing to JSR is automated. When a package's source changes on `main`,
`.github/workflows/release-jsr.yaml` calls the shared reusable workflow
[`kuboon/workflows/.github/workflows/release-jsr.yml`](https://github.com/kuboon/workflows/blob/main/.github/workflows/release-jsr.yml),
which runs `deno publish` (OIDC, no token) and pushes a `name@version` git tag.
It skips the publish when the tag already exists, so bump the `version` in the
package's `deno.json` to cut a release.

> [!NOTE]
> Each JSR package must be linked to this repository at
> `https://jsr.io/<package>/publish` for OIDC publishing to succeed.
