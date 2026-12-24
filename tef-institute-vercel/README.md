# TEF Institute Website

A responsive Next.js website starter for TEF Institute. The supplied TEF logo is included at `public/tef-logo.webp`.

## Run locally

1. Install Node.js (LTS) from https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted `tef-institute-vercel` folder in VS Code.
4. Open Terminal in VS Code and run:

```bash
npm install
npm run dev
```

5. Visit http://localhost:3000

## Deploy to Vercel (recommended: GitHub import)

1. Create/sign in to https://github.com/ and create a new empty repository.
2. Upload the CONTENTS of this project folder to the repository (not the ZIP file itself).
3. Visit https://vercel.com/new and import that GitHub repository.
4. Framework should be detected as Next.js. Keep the default build settings and click Deploy.

Alternative: install Vercel CLI and run `npx vercel` from this folder.

## Enquiry form

Without email credentials, the form prepares a WhatsApp message to +92 306 6664341. The visitor must press Send in WhatsApp to complete the enquiry.

To enable email notifications:
1. Create a Resend account at https://resend.com/ and verify a sender/domain as required by Resend.
2. Add these Environment Variables in Vercel Project Settings > Environment Variables:
   - `RESEND_API_KEY`
   - `ENQUIRY_TO_EMAIL` = `institutetef@gmail.com`
   - `ENQUIRY_FROM_EMAIL` = your verified sender, e.g. `TEF Institute <admissions@your-verified-domain>`
3. Redeploy the project.

The API route sends an email only when Resend is configured. This starter does not include a database or persistent application dashboard; add Supabase if you want enquiries stored and managed online.

## Before public launch

- Replace illustrative stock photos with TEF's own approved photos.
- Confirm fees, course durations, faculty details and program information before publishing them.
- Add the verified Google Maps embed for the exact address.
- Configure a custom domain if required.
