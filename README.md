# Galaxy Perfume

B2C online shop for perfume oils from Dubai. Built with Next.js, Three.js and GSAP.

## Commands

| Command                       | What it does                                  |
| ----------------------------- | --------------------------------------------- |
| `npm run dev`                 | Start the site at http://localhost:3000       |
| `npm run build`               | Make the production version                   |
| `npm test`                    | Unit tests                                    |
| `npm run test:browser`        | Browser tests (run a build first)             |
| `npm run test:other-browsers` | The same tests in Firefox and Safari's engine |
| `npm run lint`                | Code rules                                    |
| `npm run typecheck`           | Type check                                    |
| `npm run format`              | Format the code                               |
| `npm run check:launch`        | Lists what is missing before launch           |
| `npm run oil-photos`          | Remakes the sample bottle pictures            |
| `npm run share-image`         | Remakes the picture for shared links          |

## Before launch

- Replace the sample oils in `src/data/local/products.ts`. Their names, prices and scents are invented.
- Set the WhatsApp number or order email. Without one, shoppers can only copy their order.
- Get the draft pages approved, then remove them from `draftPages` in `src/config/site.ts`.
- Set the public address, and set `NEXT_PUBLIC_SITE_LIVE` to `true`. Search engines are blocked until then.

There is no backend or online payment. Checkout writes the order as a message, and the shopper sends it.

The visual system can be seen at `/styleguide`. Copy `.env.example` to `.env.local` to change settings.
