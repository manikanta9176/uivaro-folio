# Uivaro Folio

An original, responsive folio UI with polished interactions and reduced-motion support. Part of the Uivaro launch collection.


![Uivaro Folio preview](docs/preview.png)

[Download Next.js starter](https://github.com/manikanta9176/uivaro-folio/releases/download/v0.1.0/folio-nextjs.zip) · [Download React + Vite starter](https://github.com/manikanta9176/uivaro-folio/releases/download/v0.1.0/folio-react-vite.zip)

## Run

Requires Node.js 24+ and npm.

```sh
npm install
npm run dev        # React + Vite
npm run dev:next   # Next.js App Router
npm run build     # both editions
```

## Structure

- `packages/ui/src`: portable React/TypeScript interface and scoped CSS.
- `apps/react-vite`: self-contained development entry and Vite production build.
- `apps/nextjs`: App Router shell and static export.
- `template.json`: machine-readable distribution contract.

## Integrate in an existing application

Copy `packages/ui/src` into a component folder and install `motion@15.0.2`. Import the default export from `App.tsx` and render it on the route you choose. Copy any `public/uivaro/folio` assets to the destination public folder. Do not replace your app's root layout or router.

Views inside this template use hash navigation (`#/...`) so both starter editions and embedded installations behave consistently. Replace the small `useRoute` adapter in `shared.tsx` with your framework router when you need distinct server-rendered URLs and per-page metadata. Global resets are confined to the starter shells; template styles are scoped under `.uv` and template-specific prefixes.

## Demo boundaries

All brands, people, content and business metrics in this demo are illustrative. Forms never send data to a server. Authentication screens do not authenticate. Checkout does not process payments. Browser-local persistence is for demonstration only. Connect production services before using these flows with real customers.

## Motion and accessibility

Native scrolling, keyboard-operable controls, focusable dialogs, and `prefers-reduced-motion` support. Scroll narratives use Motion values without per-frame React state updates. Reduced motion removes spatial transitions and long sticky scenes.

## Supported targets

Next.js and React + Vite, TypeScript, React 19. Other frameworks are not yet implemented. Starter release archives contain only the chosen framework and portable UI source.

## License

Source: MIT. See [ASSETS.md](ASSETS.md) for the separate photograph license and provenance.

## Complete-page edition (v0.2.0)

See [production setup](PRODUCTION.md), [account adapter contract](ACCOUNT-ADAPTER.md), and [route manifest](template.manifest.json). The UI now includes clean routes, complete account/auth/policy/help pages, page metadata, social previews and agent discovery documents. Public deployments remain in demo mode.
