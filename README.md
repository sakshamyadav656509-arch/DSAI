# DoomScroll AI

Production-focused full-stack Next.js app that mimics YouTube UX, but every card is a playable AI-generated mini-game.

## Folder Structure

```txt
app/
  api/
    comment/route.ts
    feed/route.ts
    generate-game/route.ts
    interaction/route.ts
  globals.css
  layout.tsx
  page.tsx
components/
  FeedCard.tsx
  GameEngine.tsx
  MemeCard.tsx
  Sidebar.tsx
  TopNav.tsx
  UploadModal.tsx
  icons.tsx
lib/
  db.ts
  gameGenerator.ts
  llmPrompt.ts
  store.ts
  types.ts
  validation.ts
```

## Setup

1. `npm install`
2. `npm run dev`
3. Open `http://localhost:3000`

Optional Supabase env vars:
- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## Architecture Notes

- **State management:** reducer-driven page state (filter/query/feed/loading) plus local component state for interaction toggles.
- **Game generation:** API endpoint (`/api/generate-game`) calls generation service returning strict JSON validated by zod.
- **Validation:** centralized schema in `lib/validation.ts` enforces structured game payload compatibility.
- **Canvas scaling:** `ResizeObserver` + DPR-aware canvas sizing in `GameEngine` ensures crisp responsive rendering.
- **Engagement loop:** interaction route tracks likes/dislikes/saves/time-played/skips and can be persisted to Supabase.
- **Chaos mode:** seeded config can inject physics jitter and higher intensity speed.

## Scaling to 10k+ users/day

- Move in-memory store to Supabase/Postgres tables (`games`, `interactions`, `comments`, `sessions`).
- Add Redis caching for hot feed queries and signed seed links.
- Queue AI generation jobs (BullMQ/SQS) and pre-generate feed buffers.
- Add rate limiting + abuse controls on generation/comment endpoints.
- Use edge caching for feed payloads and image/card metadata.
- Store analytics events asynchronously to avoid blocking game loop interactions.
