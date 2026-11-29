# Qori brand assets

Run `npm run dev` and open http://localhost:5280. No dependencies or build step required. Use `npm run dev -- --port 5281` for another port.

For production, `npm run build` creates the static site in `dist/`. Vercel uses the tracked `vercel.json` configuration. Only the page, stylesheet, browser script, assets, and fonts are included in the published output.

The page includes Qori Elementare, Qori wordmark, and botanical SVGs; transparent 2400 px wide PNGs; a ZIP download; copyable brand colors; an Inter typeface section with weight specimens and font downloads; and a logo color switcher. All assets and the Inter font are served locally.

Source: https://www.figma.com/design/kZuje2xRdgSycD1wST1dkW/Design_System?node-id=54024-3580

Figma nodes: primary lockup `54024:3599`, wordmark `54024:3600`, botanical `54024:3598`. Olive comes from `54024:3582`, gold from the logo/artwork, ivory from `54024:3683`, and sage from `54024:3580`. Color names describe these source colors.

The gold SVGs are unmodified Figma exports. White (`#FFFFFF`) and black (`#000000`) logo variants change only the gold fill, preserving the original vector shapes and dimensions. The logo color control switches both logo previews and their SVG/PNG download links. The olive preview backgrounds and botanical artwork stay fixed. PNGs are rasterized at 2400 px wide with transparent backgrounds.

Palette order: Olive, Sage, Gold, Ivory, White. White (`#FFFFFF`) is an additional neutral requested for the brand page and is included in both palette downloads.

Inter is the typeface used in the supplied packaging design. The font download includes a variable TTF from the official Google Fonts repository (`ofl/inter/Inter[opsz,wght].ttf`), the local Latin WOFF2 used by the page, and the SIL Open Font License. The outlined Qori logo remains a separate asset.

`server.mjs` is a local static server bound to loopback. `assets/qori-brand-kit.zip` contains both logos in all three colors and both formats, botanical SVG/PNG, both palette files, and the three font-package files. `fonts/inter-font.zip` contains the font package on its own. The existing packaging studio is independent.
