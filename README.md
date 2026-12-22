# ai-evening

## Resend contact email

The site contact form sends through the Vercel serverless function at `/api/contact`.

Required production env:

- `RESEND_API_KEY`: Resend API key with permission to send email.

Optional production env:

- `RESEND_FROM_EMAIL`: defaults to `AI 야학 <hello@ai-night.study>`.
- `CONTACT_EMAIL`: defaults to `hello@ai-night.study`.

Resend must have `ai-night.study` verified before `hello@ai-night.study` can be used as the sender. Add the DNS records Resend gives for the domain, then set the env vars in Vercel and redeploy.

## Research archive

- [AI 야학 개편 리서치](research/README.md)
- [100스쿨 인증 커리큘럼 아카이브 — 2026-07-26 snapshot](research/04-100school-authenticated-course-archive.md)
