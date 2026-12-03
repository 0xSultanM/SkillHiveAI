# GitHub repository settings (paste-in values)

Use these exact values in **GitHub → Repository → Settings / About** after the first push.
No code changes are required.

---

## 1. About panel

**Description** (max 350 characters):

```
Explainable job-fit scores and free, streak-tracked learning roadmaps for Bangladesh's graduates. Round 1 static frontend · Aethermind 2026 · Education (Edtech) · SDG 4.4.
```

**Website** (set after Vercel deployment):

```
https://skillhive-ai.vercel.app
```

If the Vercel project uses a different name, replace this with the real production URL. Also set the same
value as `NEXT_PUBLIC_SITE_URL` in Vercel → Settings → Environment Variables.

**Topics** (comma-separated in the UI):

```
aethermind-2026
edtech
sdg-4
skill-gap
career-development
bangladesh
nextjs
typescript
tailwindcss
static-site
hackathon
```

## 2. Social preview

GitHub → Settings → Social preview → Upload an image (recommended 1280×640).

Use the generated Open Graph image from the deployed site:

```
https://skillhive-ai.vercel.app/og.png
```

(or download it from that URL and upload the file). The image is committed at `public/og.png` — dark hive background, SkillHive wordmark, headline and team names.

## 3. Repository features

| Setting | Value |
|---|---|
| Issues | Off (not needed for submission) |
| Discussions | Off |
| Wiki | Off |
| Projects | Off |
| Releases | Optional — tag `round-1` after submission |
| License | MIT (auto-detected from `LICENSE`) |

## 4. Collaborators

Add the two other registered members with **Write** access so each can push their own commits in the
build window (required for the Dec 11–20 commit rule):

- Sultan Mahmud Prince (owner)
- Hadiul Alam Hredoy
- Md Sirajul Islam

## 5. Branch protection (recommended)

- Protect `main`: require pull requests for changes after Round 1 (optional during the build window).
- Keep the Round 1 frontend on `main`; create `build/week-1` for backend work after Dec 11.

## 6. Verification

- Open the repo in a logged-out/incognito window: description, website, topics and MIT license should be visible.
- Confirm the website link opens the deployed prototype without a Vercel login wall.
- The repository must remain **static frontend + documentation only** until **Dec 11, 12:00 PM**.