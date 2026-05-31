# LearnOS — Student Dashboard

Futuristic Next.js learning dashboard with Supabase, Framer Motion, and Tailwind CSS.

## Tech Stack
- **Next.js 14** (App Router + Server Components)
- **Supabase** (PostgreSQL database)
- **Tailwind CSS** (utility styling)
- **Framer Motion** (spring animations, layout animations)
- **Lucide React** (dynamic icons)

---

## Setup Instructions

### 1. Clone & Install
```bash
git clone <your-repo>
cd learning-dashboard
yarn install
```

### 2. Create Supabase Project
1. Go to [https://supabase.com](https://supabase.com) → New Project
2. Save your **Project URL** and **anon public key** (Settings → API)

### 3. Set Up Database
1. Go to **SQL Editor** in your Supabase dashboard
2. Paste and run the contents of `supabase-seed.sql`
3. This creates the `courses` table and inserts 4 mock rows

### 4. Environment Variables
```bash
cp .env.example .env.local
```
Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

### 5. Run Development Server
```bash
yarn dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## Features
- ✅ Bento Grid layout (12-column responsive grid)
- ✅ Staggered entrance animations (Framer Motion spring)
- ✅ Card hover states with scale + border glow
- ✅ Sidebar with `layoutId` active indicator animation
- ✅ Animated progress bars (0% → actual value on load)
- ✅ 26-week contribution/activity graph
- ✅ Live streak counter animation
- ✅ Supabase Server Components data fetching
- ✅ Suspense + skeleton loaders
- ✅ Graceful error handling for DB failures
- ✅ Responsive: Desktop sidebar → Tablet icons → Mobile bottom nav

## Courses Table Schema
| Column | Type | Example |
|--------|------|---------|
| id | uuid | auto-generated |
| title | text | "Advanced React Patterns" |
| progress | integer (0-100) | 75 |
| icon_name | text | "Code2" (Lucide icon name) |
| created_at | timestamptz | auto |

## Lucide Icon Names (use in icon_name field)
`Code2`, `Brain`, `Shield`, `Server`, `BookOpen`, `Globe`, `Database`, `Cpu`, `Layers`, `GitBranch`
