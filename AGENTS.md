# Working on Agent Sites

- **Design and profile**. Edit `site.config.json` for the site identity, theme, business details, and homepage copy. Use the chosen template as the starting point. A reference supplies direction for an original layout. Confirm public contact information, brokerage, licensing details, disclosures, and image rights before launch.
- **Launch, deployment, DNS or rollback**. Read [the launch runbook](docs/launch.md) before touching a domain, hosting account, or production branch. Keep the realtor as the account owner. Use existing authenticated connections and let the owner handle verification, purchases, and authorization screens when needed.
- **Articles and SEO**. Read [the editorial workflow](docs/content.md) for draft and publication behavior, metadata checks, and repeat maintenance prompts. Verify claims before sending a draft for review.
- **Verification**. Run `npm run verify`, inspect changed pages at desktop and mobile widths, and confirm deployment with `npm run verify:live -- <canonical-url>` after publishing. Report the exact commit, preview or live URL, and any blocked step. Keep credentials out of prompts, repository files, and logs.
