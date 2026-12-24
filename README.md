# SERVORA

Set these deployment variables before building. Rebuild after changes.

| Variable | Value |
| --- | --- |
| `SITE_URL` | Public HTTPS origin for canonical URLs, sitemap and social previews. Defaults to `https://servorapest.netlify.app`. |
| `GA_MEASUREMENT_ID` | Overrides the Netlify production default `G-GR5QMFZQMZ`. An empty value disables tracking. Contact clicks and inspection drafts do not confirm a booking. |
| `GOOGLE_SITE_VERIFICATION` | Optional Search Console HTML tag content value. |
| `GOOGLE_BUSINESS_URL` | Optional public Google Business Profile URL for structured data. |

After deployment, verify ownership in Search Console and submit `/sitemap.xml`. The inspection form opens a WhatsApp or email draft for the visitor to send.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
