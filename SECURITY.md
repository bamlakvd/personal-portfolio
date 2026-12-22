# Portfolio security

## Access and publishing

- Public pages use published Sanity content. Treat public dataset fields, uploaded assets and the downloadable CV as public, even when a page does not link to them.
- Only enable credentialed Sanity CORS for exact Studio origins that you control. Review the list after domain changes. Remove obsolete domains before giving them up.
- Use a read-only Viewer token for draft preview. Keep SANITY_API_READ_TOKEN server-side, in the local ignored .env or Netlify production settings. Keep write tokens out of builds and revoke them after one-time imports.
- Keep multi-factor authentication enabled for accounts that can publish code or content. Review team members and third-party integrations periodically.

## Release checks

1. Run npm ci and npm audit. Review advisories for both the deployed application and build tools. Avoid forced major upgrades without testing Studio and the live routes.
2. Run npm run build and npx --no-install tsx scripts/check-security.mjs. Use a dummy value for SANITY_API_READ_TOKEN to check the public output without handling a real credential.
3. Check the public site, theme controls and CV. Confirm /admin/ requires a Sanity session to edit, /preview/ denies unsigned requests, and previews return private, no-store.
4. Open Presentation from an authorized Studio session and check that unpublished text stays out of a separate signed-out window.

If a credential is disclosed, revoke it at its issuer, replace it only where needed, redeploy and review account activity. Do not paste credentials into issues, logs or commits.
