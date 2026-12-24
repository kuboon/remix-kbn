/**
 * daisyUI 5 for `@remix-run/component`, without Tailwind: the parts as
 * `css()` mixins, the themes as one module each, and Tailwind-style tokens.
 *
 * - `./components`: `btn()`, `input`, `card()`, `alert()`, `modal`, ...
 * - `./tw`: `tw.spacing(4)`, `tw.text('sm')`, `tw.color('primary', 60)`, ...
 * - `./themes`: `themeCss()`, `defaultThemeCss()`; `./themes/<name>` for each theme
 * - `./base`: `baseCss`, the reset, tokens and root styles to serve once
 *
 * ```tsx
 * import { btn } from '@remix-kbn/daisyui/components'
 * import * as tw from '@remix-kbn/daisyui/tw'
 *
 * <button mix={[btn({ variant: 'primary' }), css({ marginTop: tw.spacing(4) })]}>Save</button>
 * ```
 *
 * @module
 */

export * from './components.ts'
export * as tw from './tw.ts'
export { defaultThemeCss, type Theme, themeCss, type ThemeName, themeNames } from './themes/mod.ts'
export { baseCss } from './base.ts'
