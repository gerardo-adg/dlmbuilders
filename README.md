# DLM Builders — Quiz Funnel

A 4-step quiz funnel for Meta ads traffic, built with [Astro](https://astro.build). Client site: dlm-builders.com.

## Edit
| What | Where |
|---|---|
| Phone, email, address, license, Pixel ID, webhook, chat widget | `src/site.config.ts` |
| Quiz questions and answers | `src/components/Quiz.astro` |
| Headline, photos, owner section, "How it works" | `src/pages/index.astro` |
| Reviews (real ones only) | `src/data/reviews.ts` |
| Colors and fonts | `src/layouts/Base.astro` |

## Run
```bash
npm install
npm run dev
```

## Before launch
- [ ] Set `metaPixelId`.
- [ ] Set `chatWidgetId` (turns on the Text Us page and SMS wording for A2P registration).
- [ ] Confirm the legal business name and address against the EIN letter.
- [ ] In Netlify, enable **Forms → form detection**, redeploy, and add an email notification.
- [ ] Submit a test lead and confirm it arrives under **Forms → remodel-consultation**.
