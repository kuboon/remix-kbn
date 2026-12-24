import { assert, assertEquals } from '@std/assert'

import { defaultThemeCss, themeCss, themeNames } from './themes/mod.ts'
import light from './themes/light.ts'
import dark from './themes/dark.ts'
import * as tw from './tw.ts'
import { baseCss } from './base.ts'

Deno.test('themeCss sets every variable on the selector', () => {
  const css = themeCss(light, '[data-theme="light"]')
  assert(css.startsWith('[data-theme="light"] {'))
  assert(css.includes('--color-primary: oklch(45% 0.24 277.023);'))
})

Deno.test('defaultThemeCss puts dark under prefers-color-scheme', () => {
  const css = defaultThemeCss(light, dark)
  assert(css.includes('@media (prefers-color-scheme: dark)'))
})

Deno.test('every listed theme has a module', async () => {
  for (const name of themeNames) {
    const mod = await import(`./themes/${name}.ts`)
    assert(mod.default['--color-base-100'], name)
  }
})

Deno.test('tw tokens are CSS variables', () => {
  assertEquals(tw.spacing(4), 'calc(var(--spacing) * 4)')
  assertEquals(tw.spacing(0), '0')
  assertEquals(tw.text('sm'), {
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
  })
  assertEquals(
    tw.color('base-content', 60),
    'color-mix(in oklab, var(--color-base-content) 60%, transparent)',
  )
})

Deno.test('baseCss orders rmx above the reset and defines the tokens', () => {
  assert(baseCss.startsWith('@layer theme, base, rmx;'))
  assert(baseCss.includes('--spacing: 0.25rem;'))
})
