# Crocs × Cimulate

Sales microsite comparing captured Crocs search results with Cimulate-powered retailer examples. The site uses the Salesforce-branded Ariat template and runs with TanStack Start, React, Vite and Nitro.

## Development

Use Node 24 and npm 11.

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3000
```

Open the homepage and select each of the three search comparisons. Either screenshot can be opened at full size.

```sh
npm test
npm run lint
npm run typecheck
npm run build
npm run test:deployment
```

The production build writes the Vercel Build Output API artifacts under `.vercel/output`. No application credentials or backend services are required.

The supplied search captures are in `public/images/crocs` with source filenames and checksums recorded in `docs/screenshot-manifest.json`. The Crocs wordmark is from the header on [crocs.com](https://www.crocs.com/).
