# dallas-shine-cleaning
# Dallas Shine Cleaning Co. — Demo Website

A responsive React + Vite cleaning-business website concept with a Supabase quote-request form, prepared for Render Static Site deployment.

**Important:** Dallas Shine Cleaning Co. is fictional. This project is a portfolio/sales demonstration, not the official website of a real business. Replace demo branding, copy, contact details, photos and service claims with information authorized by a real client before publishing a client website.

## Requirements

- Node.js 20 or newer
- npm
- A Supabase account/project
- A GitHub account
- A Render account

## 1. Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## 2. Configure Supabase

1. Create a project at https://supabase.com.
2. Open SQL Editor.
3. Paste and run `supabase/schema.sql`.
4. Copy your Project URL and publishable/anon key.
5. Add them to `.env.local`:

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

Restart Vite after changing environment variables.

Never put a Supabase service-role or secret key in frontend code.

## 3. Test the form

- Submit a test enquiry.
- Open Supabase Table Editor.
- Check `quote_requests` for the submitted record.

## 4. Deploy to Render

1. Push this project to GitHub.
2. Open Render.
3. Choose New + > Static Site.
4. Connect your GitHub repository.
5. Build command: `npm install && npm run build`
6. Publish directory: `dist`
7. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
8. Deploy.

## 5. Before using this for a paying client

- Obtain permission to use the client's branding and photos.
- Replace fictional business information.
- Add the client's actual contact details.
- Test form delivery and mobile layout.
- Use a client-owned domain and Supabase project where practical.
- Agree on scope, revisions, hosting and maintenance.

## Project structure

```text
dallas-shine-cleaning/
├── index.html
├── package.json
├── vite.config.js
├── render.yaml
├── .env.example
├── .gitignore
├── README.md
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   └── supabaseClient.js
└── supabase/
    └── schema.sql
```
