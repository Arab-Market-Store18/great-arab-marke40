# السوق العرب — Arab Market

منصة تجارة إلكترونية عربية تتيح للبائعين نشر المنتجات والخدمات، وللمعلنين شراء مساحات إعلانية.

## Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Database / Auth**: Supabase
- **Image hosting**: Cloudinary
- **UI**: Tailwind CSS + Radix UI + shadcn/ui
- **State**: Zustand + TanStack Query
- **Language**: TypeScript

## Running the project

```bash
pnpm run dev
```

Starts the dev server on port 5000 (`http://0.0.0.0:5000`).

## Environment variables

All keys are stored in `.env.local`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `NEXT_PUBLIC_CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_URL` | Cloudinary full URL |
| `HUGGING_FACE_HUB_TOKEN` | HuggingFace token (AI recommendations) |

## Key directories

- `src/app/` — Next.js App Router pages and API routes
- `src/app/admin/` — Admin panel (banners, advertisements)
- `src/app/advertise/` — Advertiser flow (request, payment, my ads)
- `src/app/api/` — API routes (products, sellers, search, recommendations)
- `supabase/` — Supabase config/migrations

## User preferences

- لا تعدّل البنية الأصلية للمشروع بدون طلب صريح
