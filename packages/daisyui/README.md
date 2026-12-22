# daisyui

[daisyUI 5](https://daisyui.com) for [`@remix-run/component`](https://www.npmjs.com/package/@remix-run/component), without Tailwind: the parts as `css()` mixins, the themes as one module each, and Tailwind-style tokens.

```sh
deno add jsr:@remix-kbn/daisyui
```

No class scanner and no CSS build. A part is a JS value, so a page gets the rules of the parts it renders (`css()` writes them into the server-rendered HTML), and a theme is a module, so an app bundles, or loads on demand, only the themes it uses.

## Parts: `/components`

```tsx
import { css } from '@remix-run/component'
import { alert, btn, card, cardBody, input } from '@remix-kbn/daisyui/components'
import * as tw from '@remix-kbn/daisyui/tw'

<div mix={card({ border: true })}>
  <div mix={[cardBody, css({ padding: tw.spacing(6) })]}>
    <input mix={input} />
    <button mix={btn({ variant: 'primary', block: true })}>Sign in</button>
    <div role='alert' mix={alert({ kind: 'info', soft: true })}>…</div>
  </div>
</div>
```

`btn`, `input`, `card`, `cardBody`, `cardTitle`, `alert`, `badge`, `join`, `loadingSpinner`, `fieldset`, `fieldsetLegend`, `fieldsetLabel`, `label`, `link`, `modal`, `modalBox`, `modalAction`, `modalBackdrop`, `toastTopEnd`, `navbar`, `navbarStart`, `navbarEnd`, `dropdown`, `dropdownContentEnd`.

The parts sit in `@layer ui` inside the runtime's `rmx` layer, so a plain `css()` on the same element wins over them, as a Tailwind utility wins over a daisyUI class.

## Tokens: `/tw`

`tw.spacing(n)` is `calc(var(--spacing) * n)`, so changing `--spacing` rescales every gap at once. Also `tw.text('sm')` (size and line height, to spread), `tw.color('base-content', 60)`, `tw.container.md`, `tw.fontWeight.bold`, `tw.shadow.sm`, `tw.radius.box` and `[tw.sm]` for the `sm` breakpoint.

## Themes: `/themes`, `/themes/<name>`

Every daisyUI theme, generated from daisyUI's own table (`deno task gen-themes`).

```ts
import { defaultThemeCss, themeCss } from '@remix-kbn/daisyui/themes'
import light from '@remix-kbn/daisyui/themes/light'
import dark from '@remix-kbn/daisyui/themes/dark'

defaultThemeCss(light, dark) // light, or dark when the OS prefers it
themeCss(dark) // :root { color-scheme: dark; --color-base-100: …; … }

// In the browser, load the picked theme as its own chunk (deno bundle --code-splitting):
const { default: theme } = await import('@remix-kbn/daisyui/themes/dracula')
```

## Base: `/base`

`baseCss` is the CSS to serve once per page: the layer order (`theme, base, rmx`), the tokens `tw` reads, Tailwind v4's preflight and daisyUI's root styles.

## License

MIT. The parts and themes are ported from daisyUI, and `baseCss` from daisyUI and Tailwind CSS, both MIT; see [LICENSE](./LICENSE).
