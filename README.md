# Beamlak Tesfaye _ Portfolio

Astro serves the public portfolio from Netlify. Sanity Studio is mounted at `/admin`; Sanity login and project membership control editing. Public pages are built as static files. Only the draft-preview routes use Netlify's server runtime.

## Local development

1. Install Node.js 22 and dependencies: `npm install`.
2. Copy `.env.example` to `.env`. Keep tokens local; `.env` is ignored by Git.
3. Add `http://localhost:4321` as a Sanity CORS origin with credentials enabled (Sanity project settings → API → CORS origins).
4. Run `npm run dev`, then open `http://localhost:4321/` for the site and `http://localhost:4321/admin` for the Studio.
5. Published pages can build without tokens. Draft preview requires a Sanity Viewer token in `SANITY_API_READ_TOKEN`.

## Initial CV content

The initial CV-derived profile, projects, skills, experience, and awards are in `src/data/portfolio.ts`. To create the corresponding Sanity documents once, create an Editor token in Sanity project settings, put it in the local `.env` as `SANITY_API_WRITE_TOKEN`, then run:

```sh
npm run sanity:seed
```

The seed command creates only missing documents, and does not overwrite existing Sanity content. Upload your portrait in Studio. The CV file and phone number are intentionally not seeded. Remove the write token from `.env` after the import; never add it to Netlify or commit it.

## Editing the portfolio

Open Profile and sections to manage the intro, profile photo, public links, publications, journal and photography. Journal entries sort by date. Drag photographs to change their order. Empty collections stay hidden. The CV field overrides the public PDF in public/Beamlak_Tesfaye_CV.pdf.

In Sanity Studio, open a project, upload a cover image and add alternative text. Turn on **Use cover on homepage instead of illustration** and publish. The homepage shows featured projects as cards. The archive and detail page use the uploaded cover regardless of this switch. Use the gallery for screenshots and the demo link for video.

## Draft preview and publishing

- Create a Sanity **Viewer** token and set `SANITY_API_READ_TOKEN` in the local `.env` and Netlify environment variables. It is server-only; do not prefix it with `PUBLIC_` or put it in browser code.
- The Studio Presentation tool opens `/preview/` and `/preview/projects/<slug>/`. Its signed preview handshake enables a secure, server-rendered draft view. Invalid preview links are rejected.
- Add the deployed site's origin as a Sanity CORS origin with credentials enabled. Use HTTPS in production.
- Create a Netlify Build Hook, then configure a Sanity webhook for published changes to `siteProfile`, `siteSettings`, and `project` documents to call that hook. Keep the hook URL in Sanity's webhook settings; do not commit it.
- The public pages are static. Publishing in Sanity updates them only after a successful Netlify production build. If a cover still shows its old illustration, compare the publish time with the latest production deploy. If no build started, check the webhook delivery or trigger one production build in Netlify after finishing your edits. Drafts remain private to authorized Sanity users and the signed preview flow.

## Netlify deployment

`netlify.toml` sets `npm run build` and `dist`. Connect the GitHub repository to the Netlify site. Netlify's deploy URL is used for the Presentation Tool unless `SANITY_STUDIO_PREVIEW_URL` is explicitly set. After deployment, add the production and custom-domain origins to Sanity CORS settings.

## Backups and recovery

Export the dataset, including assets, before significant changes and keep the archive outside the public site and Git repository:

```sh
npx sanity datasets export production ./portfolio-backup.tar.gz --project xor15bts
```

For recovery, create a separate dataset first, import the backup there, and verify the content before pointing the site at it:

```sh
npx sanity datasets create recovery --project xor15bts
npx sanity datasets import ./portfolio-backup.tar.gz --project xor15bts --dataset recovery
```

Sanity Studio's document history can restore previous document versions. Dataset export archives provide a separate recovery copy. Restrict Sanity project membership to the people who should edit the site.

## Current limitations

- The custom domain, Netlify connection, Sanity CORS origins, tokens, initial content import, and publish webhook require your account setup; none are embedded in the repository.
- Draft preview is unavailable until `SANITY_API_READ_TOKEN` is configured in the local environment and Netlify.
