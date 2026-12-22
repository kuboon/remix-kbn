/**
 * Turning a theme into CSS. The themes themselves are one module each,
 * `@remix-kbn/daisyui/themes/<name>`, so an app bundles (or, with a dynamic
 * `import()`, loads) only the ones it uses.
 *
 * ```ts
 * import { defaultThemeCss, themeCss } from '@remix-kbn/daisyui/themes'
 * import light from '@remix-kbn/daisyui/themes/light'
 * import dark from '@remix-kbn/daisyui/themes/dark'
 *
 * defaultThemeCss(light, dark) // light, or dark under prefers-color-scheme: dark
 * themeCss(dark, '[data-theme="dark"]')
 * ```
 *
 * @module
 */

import type { Theme } from './types.ts'

export type { Theme }
export { type ThemeName, themeNames } from './names.ts'

const declarations = (theme: Theme, indent: string): string =>
  Object.entries(theme).map(([k, v]) => `${indent}${k}: ${v};`).join('\n')

/** CSS that sets `theme` on `selector` (the whole page by default). */
export const themeCss = (theme: Theme, selector = ':root'): string =>
  `${selector} {\n${declarations(theme, '  ')}\n}\n`

/** CSS that follows the OS: `light`, or `dark` under `prefers-color-scheme: dark`. */
export const defaultThemeCss = (light: Theme, dark: Theme, selector = ':root'): string =>
  themeCss(light, selector) +
  `@media (prefers-color-scheme: dark) {\n  ${selector} {\n${declarations(dark, '    ')}\n  }\n}\n`
