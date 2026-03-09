# HomeSync — Huddle

A household management app for tracking bills, chores, groceries, and members. Built with React, Vite, Tailwind CSS, and Supabase.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — development server and bundler
- **Tailwind CSS** + **shadcn/ui** — styling and components
- **Supabase** — backend and real-time data
- **React Router** — client-side routing

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Supabase

Create `utils/supabase/info.tsx` (this file is intentionally git-ignored — never commit it):

```ts
export const projectId = "YOUR_PROJECT_ID";
export const publicAnonKey = "YOUR_ANON_KEY";
```

### 3. Start the dev server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### 4. Build for production

```bash
npm run build
```

## Project Structure

```
src/
  app/
    components/   # Page components (dashboard, bills, chores, grocery, members)
    ui/           # Reusable shadcn/ui primitives
  styles/         # Global CSS and Tailwind config
supabase/
  functions/      # Edge functions (Hono server)
utils/
  supabase/       # Supabase client config (git-ignored)
```

## Security Notes

- `utils/supabase/info.tsx` is listed in `.gitignore` — **do not remove it from the ignore list**.
- Never commit API keys or secrets to version control.

