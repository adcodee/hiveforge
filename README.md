# HiveForge — hiveforge.co.uk

The build log and project site of Adule Grant: a Wiltshire taxi driver building
real software with AI agents. HiveForge is the name everything sits under.

**What the site is:** products (Patch Access, Brass, Lang, G/Roundtable) with
honest status, plus an honest build log: what shipped, what broke, whose fault,
and the rule added so it doesn't happen twice. **What it isn't:** an agency
sales page. There are no prices, no lead form and no phone number.

Stack: Next.js 15 (App Router) · Tailwind 3 · Vercel · xAI (chat) · Resend (email).

## Writing a build-log post

1. Add `content/log/YYYY-MM-DD-short-slug.md`:

   ```markdown
   ---
   title: "What happened, in a few words"
   date: 2026-12-10
   summary: "One or two sentences for cards, RSS and link previews."
   project: Patch Access          # groups posts on /log
   outcome: broke                 # shipped | broke | fixed
   cause: both                    # me | ai | both | n/a
   rule: "The rule I added so it doesn't happen twice."
   social:
     x: "Max 256 characters (room is kept for the link)."
     linkedin: |
       Longer LinkedIn version.
     instagram: |
       Caption plus #hashtags.
     facebook: |
       Facebook version.
   ---

   The full post, in Markdown.
   ```

2. `npm run build`. A missing field, an unknown `outcome`/`cause` or an X
   text that's too long **fails the build** with the file name and the problem.
3. Push to `main`. Vercel publishes it to the home page, `/log`, `/log/<slug>`,
   the RSS feed (`/log/rss.xml`) and the sitemap.
4. `npm run social -- <slug>` prints each platform's text with the post link
   and character counts, ready to paste. `npm run social` lists the slugs.

## Chat

`/api/chat` uses xAI (Grok). Its instructions (`SYSTEM_PROMPT` in
`app/api/chat/route.ts`) hold the product facts and their status, so **update
them when a product's status changes**, and update `components/Products.tsx` too.

- Rate limit: 20 requests per 10 minutes per IP (`lib/rate-limit.ts`, ported
  from Lang). It applies per serverless instance, so it's best-effort. The
  real spending ceiling is the monthly cap in the xAI console.
- If the AI can't answer (no key, timeout, error, rate limit), the widget shows
  a coded offline reply and an email form instead.
- Conversations are **signed**: the server signs the history it returns
  (`lib/chat-signature.ts`) and refuses any history it didn't sign, so a
  caller can't invent earlier AI replies to talk the bot out of its rules.
  The key is `CHAT_SIGNING_SECRET`, or one derived from `XAI_API_KEY`.
- "Email this chat to Adule" (`app/actions.ts`) emails **only Adule**, with
  reply-to set to the visitor. Nothing is ever sent to an address a visitor
  typed; the visitor's confirmation is shown in the chat. Capped at 3 per hour
  per IP, with a honeypot, and all user text in the email HTML is escaped.

## Analytics and cookies

Google Analytics (`components/Analytics.tsx`) loads **only after the visitor
clicks Accept** on the cookie banner. Before that, and after Decline, no GA
script or cookie. "Cookie settings" in the footer reopens the banner, and
declining after accepting clears the GA cookies and reloads the page.

## Tests

```bash
npm test           # unit tests (node:test via tsx)
```

CI (`.github/workflows/ci.yml`) runs the tests and `npm run build` on every
push and pull request.

## Environment variables (Vercel)

| Variable | Used for |
|---|---|
| `XAI_API_KEY` | Chat replies. Without it, the chat runs in email-fallback mode. |
| `XAI_MODEL` | Optional; defaults to `grok-3`. |
| `CHAT_SIGNING_SECRET` | Optional; signs chat history. Defaults to a key derived from `XAI_API_KEY`. |
| `RESEND_API_KEY` | Chat emails. The `hiveforge.co.uk` domain must be verified in Resend. |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 (only after cookie consent). |

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-checks and validates every log post
npm test           # unit tests
```

With no `.env.local`, the site runs fully and the chat goes straight to its
offline fallback, which is handy for testing that path.
