<<<<<<< HEAD


A responsive React + Vite cleaning-business website concept with a Supabase quote-request form, prepared for Render Static Site deployment.

**Important:** Dallas Shine Cleaning Co. is fictional. This project is a portfolio/sales demonstration, not the official website of a real business. Replace demo branding, copy, contact details, photos and service claims with information authorized by a real client before publishing a client website.

## Requirements

- Node.js 20 or newer (Node 20 LTS recommended)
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

On Windows PowerShell, copy the environment template with:

```powershell
Copy-Item .env.example .env.local
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## 2. Configure Supabase

1. Create a project at https://supabase.com.
2. Open **SQL Editor** in the Supabase dashboard.
3. Paste and run `supabase/schema.sql`.
4. Open **Project Settings > API** (or the API keys page).
5. Copy the Project URL and the publishable/anon key.
6. Put them in `.env.local`:

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

7. Restart the Vite server after changing environment variables.

The public browser key is expected to be visible in a client-side app. Security comes from Row Level Security. This project creates an insert-only public policy: visitors can submit enquiries but cannot read, edit or delete them. Review enquiries inside the authenticated Supabase dashboard.

**Never put a Supabase service-role/secret key in a `VITE_` variable or frontend code.** For a production business, add server-side spam protection/rate limiting and consider CAPTCHA or an Edge Function before accepting public submissions.

## 3. Test the form

- Fill out all required fields.
- Submit a test enquiry.
- In Supabase, open **Table Editor > quote_requests** and verify that the row was inserted.
- If submission fails, check the browser console and Supabase logs.
- If you see the "not connected" message, check `.env.local` and restart Vite.

## 4. Deploy to Render

### Option A — Render dashboard

1. Push this project to a GitHub repository.
2. In Render, choose **New + > Static Site**.
3. Connect the GitHub repository.
4. Build command: `npm install && npm run build`
5. Publish directory: `dist`
6. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Deploy.

The included `render.yaml` can also be used with Render Blueprint deployment. Confirm the environment variables are entered in the Render service settings.

### Option B — Git commands

```bash
git init
git add .
git commit -m "Create Dallas Shine cleaning demo"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/dallas-shine-cleaning.git
git push -u origin main
```

Then connect the repository in Render.

## 5. Before using this for a paying client

- Get written approval to use the client's name, logo, photos and business details.
- Replace all fictional claims and placeholder content.
- Add the client's actual phone, email, service area and business hours.
- Set up a client-owned Supabase project and Render account where practical.
- Use a client-owned domain.
- Test form delivery and mobile layout.
- Add a privacy policy that accurately explains how enquiries are collected and used.
- Confirm who receives and responds to the enquiries.
- Agree on scope, revisions, hosting, domain renewals and maintenance in writing.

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
=======

>>>>>>> b61d66e520ae3a607932fcf025ebd9d6d3941d91
