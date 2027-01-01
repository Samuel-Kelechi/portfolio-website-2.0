# Content Inventory

This document tracks the content the site needs and what has been supplied. Enter confirmed facts only, and leave unknown fields as TBD.

**Entries marked TBD are for planning. Do not publish them or turn them into dummy cards.**

**Removed (user request, 2026-12-30):** the placeholder project-logo film strip below the hero (`src/components/ProjectStrip.astro`), with its animation and spacing. The projects appear in the My Works lineup, unchanged.

**Temporary exception (user request, 2026-12-12):** the homepage lineup has six cards from `src/data/projects.ts`, each project still marked `isPlaceholder` until its open questions are answered:
- **Cards 01–03:** labeled "Case study", grouped as `#case-studies`.
- **Cards 04–06:** labeled "Live project", grouped as `#live-projects`.

**Removed (user request, 2026-12-30):** the placeholder Projects 04 (a case study) and 08 (a live project), with their cards, strip icons, footer links, and pages at `/projects/project-04/` and `/projects/project-08/`. They had no assets. The remaining projects were renumbered in the same order: Bonsai 05 → 04, MacroFactor 06 → 05, and The Athletic 07 → 06; Beamo, Subtrack, and Orbit keep 01–03. The sections below use the new numbers.

Each card's Explore link opens the project's page at `/projects/<slug>/`, named after the project (see [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#routes-and-redirects)): `/projects/beamo/`, `/projects/subtrack/`, `/projects/orbit/`, `/projects/bonsai/`, `/projects/macrofactor/`, and `/projects/the-athletic/`. All six pages share one layout (2026-12-19). While a project is marked `isPlaceholder`, its page is titled "(placeholder)" and marked `noindex`. A new placeholder project would show only placeholders: its name and description, a logo placeholder, "TBD" for every information field, one framed image placeholder headed "Placeholder image heading" and captioned "Caption coming soon.", and information columns and summary paragraphs that start with "Placeholder".

**Project 01, Beamo (supplied 2026-12-29):** a case study (type `case-study`, so no live link), from the user's Figma file "Beamo" (page "Screens") and the context they supplied: students in Nigeria can find it difficult to find tutors and learn effectively online; Beamo connects students with tutors and helps tutors understand where students are struggling; the learning plan accounts for both the student's needs and the tutor's plan; the first lesson is a free trial; and 12 lessons must be completed before a tutor is paid. The user designed it.
- **Name and description:** "Beamo", "A platform that connects students with tutors".
- **Logo:** `public/images/projects/project-01/beamo-logo.png`, the mark cropped from the user's export of the Figma "Logo" frame (99 × 77 px) with its white background made transparent; colors unchanged (`#ff5a00`, `#002b8f`). Shown in its own colors on a white tile (`logo.background`, user request) on the card and the detail page.
- **Information row (supplied 2026-12-29):** Role: Designer; Team: Solo; Scope: E-learning; Platforms: Web; Years: 2025.
- **Card tags:** Design, Students & tutors, Nigeria. White text (user request), on `#002b8f` in light mode so it can be read.
- **Card image:** the landing page, `01-hero.png`.
- **Accent:** `#002b8f`, the logo's navy (user request: the hover line in the logo's blue), with white on it (12:1). Text uses the logo's orange: `#993600` (the designs' progress-bar shade) in light mode (6.4:1) and `#ff5a00` in dark mode (5.9:1).
- **Information columns:** the supplied rules, not results: Free, trial lesson; 12 lessons before a tutor is paid; 2 sides of the learning plan.
- **Summary:** The problem and What we built are written from the supplied context; at the user's request (2026-12-29), What we built is headed "What I have designed so far" (`whatWeBuiltHeading`). My part and The result are the user's wording (2026-12-29): "All the user journeys have been designed by me so far." and "Beamo is still in the design phase, with development in sight."

**Beamo case study (2026-12-29):** five chapters (Find, Talk, Try, Commit, Teach) with nine numbered decisions, four problems (P1–P4) from the supplied context, "For students" and "For tutors" tags, two small step diagrams (the trial booking, and trial to tutor payout), a two-by-two screen group, and a Student / Tutor toggle on the home page (a comparison with its own labels). The Figma MCP plan limit stopped screenshots after 16 of 25 frames, so the screens come from the user's exports of every frame in `~/Documents/Beamo/` (1440 px wide), copied unmodified to `public/images/projects/project-01/`:

| Portfolio file | Source export (Figma frame) |
|---|---|
| `01-hero.png` | Hero screen.png |
| `02-find-tutors.png` | Filtering/finding tutors.png |
| `03-tutor-profile.png` | Tutor profile.png |
| `04-messages.png` | Tutor messaging & learning goals.png |
| `05-book-trial.png` | Trial class booking.png |
| `06-trial-details.png` | Trial class booking checkout.png |
| `07-booking-confirmed.png` | Confirmation screen-1.png (the version without confetti) |
| `08-hub-trial-lesson.png` | Learning hub/trial lesson.png |
| `09-classroom-entry.png` | Classroom entry screen.png |
| `10-classroom.png` | Classroom.png |
| `11-trial-review.png` | Trial class review.png |
| `12-payment.png` | Payment & checkout.png |
| `13-hub-lessons.png` | Learning hub/lessons.png |
| `14-hub-calendar.png` | Learning hub/calendar.png |
| `15-hub-tutors.png` | Learning hub/tutors.png |
| `16-home-student.png` | Post-trial continuation/student home page.png |
| `16-home-tutor.png` | My learning/tutors.png |
| `17-tutor-balance.png` | My learning/tutors-1.png |

Not used: Onboarding.png (sign-up), Confirmation screen.png (the confetti version), Project name.png (the wordmark), and Logo.png apart from the mark. The Figma file's second Tutor profile frame and the Styles-Tokens-Elements page weren't reviewed, because of the plan limit.

**Beamo open questions:** in `confirm` fields, shown on the local development server only. They cover: why the trial is free; why tutors are paid after 12 lessons and what happens if a plan stops early; research, metrics, and dates; whether the people, prices, and dates in the screens are examples; rights to the photos in the designs; a sharper (SVG) logo and a dark-background version; 2× exports of the screens; what the tutor badges mean; the "Make a payment" step beside the chat; what "Share your learning needs" asks for; whether trial reviews feed the profile ratings; the undesigned Lesson statistics and Classroom tabs; how the two sides' input becomes one learning plan; and what the tutor's balance includes. Its URL is `/projects/beamo/` (formerly `/projects/project-01`, which redirects), and `isPlaceholder` stays `true`.

**Project 02, Subtrack (supplied 2026-12-29):** a case study (type `case-study`, so no live link: the material names no live product), from the user's folder `~/Documents/Subtrack` (25 mobile screens) and the product's Framer page (`https://uplifted-imaginations-567908.framer.app/projects/subtrack`, read 2026-12-29). The page describes Subtrack as a mobile-first personal finance app that helps Nigerians discover, understand, and manage recurring payments; the visibility gap a bank statement leaves; the bank account as the source of truth; three steps (Discover, Understand, Act); four questions (what am I paying for, how much does it cost, is it still worth it, what should I do next); and three challenges (trust in bank connections, where people sign in with their bank and Subtrack never takes credentials; manual entry as an invitation, not a requirement; and depth against simplicity). Its metadata: Year 2025, Industry Fintech, Client Personal, duration 3 weeks. It names no role, team, research, or outcomes. The user's own wording on the story was not supplied; they allowed the case study to be written in the site's words (2026-12-29).
- **Name and description:** "Subtrack", "A personal finance app for tracking recurring payments".
- **Logo:** `public/images/projects/project-02/subtrack-logo.png`, a 168 × 168 px crop of the white mark on its orange from the user's "Logo & Splash screen.png", unchanged (user request: keep the white mark on orange). `logo.background` is `#ff6b00`, so the card and detail page show it on an orange tile.
- **Information row:** Role: Designer and Team: Solo (supplied 2026-12-29); Scope: Fintech (the page's industry); Platforms: Mobile (the page says mobile-first; the screens are phone-sized); Years: 2025 (the page's year).
- **Card tags:** Fintech, Mobile-first, Nigeria.
- **Card image:** the dashboard, `08-dashboard.png`.
- **Accent:** `#ff6b00`, the logo's and the buttons' orange, with the dashboard's dark brown `#331500` on it (5.7:1; white on it would be only 2.9:1). Text uses `#994000` (the designs' switch shade) in light mode and `#ff6b00` in dark mode.
- **Information columns:** 4 questions (design brief); Read-only (bank connection through Mono); 3 weeks (project duration).
- **Summary:** The problem and What we built are written from the Framer page and the screens; at the user's request (2026-12-29), What we built is headed "What I have designed so far" (`whatWeBuiltHeading`). The result is the user's wording (2026-12-29): "Subtrack is still in the design phase, with development also in sight." My part is a draft awaiting the user's wording.

**Subtrack case study (2026-12-29):** the onboarding screens' three promises as a group of three phones above the information columns, then "Four questions" (Q1–Q4) instead of "The problems", and four chapters (Connect, Discover, Understand, Act). Entries are labelled by kind: three challenges from the Framer page (Challenge 01–03, as the challenge, the approach, and why it matters) and four flows (Flow 01–04, told in paragraphs). Screens are framed as phones: a trio, pairs, and two "spotlight" singles beside their text. One step diagram (the bank connection). The 16 screens are the user's exports (780 × 1688), copied unmodified to `public/images/projects/project-02/`:

| Portfolio file | Source export |
|---|---|
| `01-connect-securely.png` | Value prop & Onboard screen.png |
| `02-we-find-what-you-miss.png` | Value prop & Onboard screen 5.png |
| `03-decide-with-insights.png` | Value prop & Onboard screen 6.png |
| `04-connect-bank.png` | Connect Bank.png |
| `05-select-bank.png` | Connect Bank 3.png |
| `06-connecting-bank.png` | Selected Bank Interface-1.png |
| `07-add-subscription-manually.png` | Add Subscription Manually.png |
| `08-dashboard.png` | Dashboard.png |
| `09-subscriptions.png` | Subscriptions.png |
| `10-upcoming-renewals.png` | Upcoming Renewals.png |
| `11-subscription-netflix.png` | Detailed Subscription.png |
| `12-subscription-claude.png` | Detailed Subscription 3.png |
| `13-insights.png` | Insights.png |
| `14-insights-review.png` | Insights-1.png |
| `15-notifications.png` | Notifications.png |
| `16-renewal-reminder.png` | Renewal (in-app) notification.png |

Not used: Splash screen.png ("a morgan service"), Logo & Splash screen.png apart from the mark, Onboard.png (the sign-up sheet), Profile screen.png, Filtered Subscriptions.png (a near-duplicate of Subscriptions), Push Notifications.png (a device mockup; its third notification reads "Substrack"), and three screenshots of other companies' real screens with personal details: Selected Bank Interface.png (the Access Bank app), Selected subscription cancellation.png (Claude's settings), and Selected cancellation screen.png (Netflix's account page).

**Subtrack open questions:** in `confirm` fields, shown on the local development server only. They cover: My part; iOS, Android, or both; whether 2025 is right (the Framer page was published 2 November 2026); "Trusted by 5 million+ users" on the onboarding screens; whether the names, amounts, and dates are examples, since some disagree; rights to the service and bank logos, and to the Access Bank sign-in page behind screen 06; whether Mono is the intended partner; what Cancel Subscription and the reminder's Cancel do; "a morgan service" on the splash screen; whether any screen left out should be added; and an SVG of the logo. Its URL is `/projects/subtrack/` (formerly `/projects/project-02`, which redirects), and `isPlaceholder` stays `true`.

**Project 03, Orbit (supplied 2026-12-30):** a case study (type `case-study`, so no live link), from the user's folder `~/Documents/Orbit` (18 screens, 2880 × 2048, a 1440 × 1024 web layout at 2×, all reviewed; the only Orbit folder found) and the user's Orbit page on their Framer site, which gives the intro, the problem, the approach, the challenges, and the summary, plus Year 2026, Industry AI, Client Morgan, and Project Duration 5 weeks. The user designed it alone.
- **Name and description:** "Orbit", "A generative AI workspace for long conversations" (from the Framer intro).
- **Logo:** `public/images/projects/orbit/orbit-logo.png`, 261 × 261 px: the globe mark cropped from the splash screen (Onboarding 6.png), unchanged, on that screen's own background (`#18181b`), which is also its `logo.background`. No logo file was supplied, so an official file (ideally SVG) is still wanted.
- **Information row (supplied 2026-12-30):** Role: Designer; Team: Solo; Scope: AI; Platforms: Web; Years: 2026.
- **Card tags:** Generative AI, Web, Navigation.
- **Card image:** the chat with the Chat chain open, `08-chat-chain-open.png`.
- **Accent:** `#845ec2`, the designs' Continue-button and prompt-bubble purple, with white on it (4.8:1), in both themes. Text uses `#4f3874`, the Upgrade button's purple, in light mode (8.8:1) and `#9d7ece`, the Summary and Sources links, in dark mode (5.6:1). A draft until the user confirms it.
- **Information columns:** 17 prompts (the Chat chain); 2 widths (side panels open or folded); 5 weeks (project duration, from the Framer page).
- **Summary:** The problem and What I have designed so far (`whatWeBuiltHeading`, the user's wording) are written from the Framer page and the screens. My part is Beamo's, as the user asked: "All the user journeys have been designed by me so far." The result is the user's wording: "Orbit is still in the design/case study phase, with development in sight." (Beamo's own result reads "still in the design phase", without "/case study"; see the open questions.)

**Orbit case study (2026-12-30):** the landing page as one framed image under "Think. Ask. Explore." above the information columns, then "The questions I designed around" (Q1 Find any moment without scrolling; Q2 Show enough, not everything; Q3 Keep up as the chat grows; Q4 Stay clear in every state, from the Framer page's problem and challenges), and four chapters: Sign up, Ask, Navigate, and Return & share. Entries: one flow, five decisions, and a challenge. To differ from Beamo, sign-up is a `steps` flow, the response states and the navigator's two panel widths are toggles in one frame (Working / Offline, Panels open / Panels folded), and sharing is a pair. Images 01–12 (14 files) are copied unmodified from the folder:

| Portfolio file | Source file |
|---|---|
| `01-landing.png` | Onboarding 1.png |
| `02-sign-up.png` | Onboarding 4.png |
| `03-preferences.png` | Onboarding 5.png |
| `04-splash.png` | Onboarding 6.png |
| `05-home.png` | Home.png |
| `06-adding-a-file.png` | Adding a file.png |
| `07-response-working.png` | Almost ready screen.png |
| `07-response-offline.png` | Offline state.png |
| `08-chat-chain-open.png` | Inside chat.png |
| `08-chat-chain-folded.png` | Collapsed sidebar chat.png |
| `09-after-the-answer.png` | Extra features on prompt return.png |
| `10-search-chats.png` | Search screen.png |
| `11-share-chat.png` | Share chat.png |
| `12-share-prompt.png` | Share prompt.png |

Not used: File preview (the user's Certificate of Call to the Bar in full, with their name and certificate number; a thumbnail too small to read appears in `06-adding-a-file.png`); Onboarding 2 and 3, centred versions of the sign-in and preferences screens (the split versions were used); and Profile & Settings (the account menu). The sign-in screen shows the site's contact address in its email field. No mobile screens were in the folder.

**Orbit open questions:** in `confirm` fields, shown on the local development server only. They cover: Platforms (Web) against the request's mention of mobile screens and the Framer site's "Orbit (Mobile)" entry; whether to name the client, Morgan; research, testing, or outcomes; the result's "/case study" wording against Beamo's; the user's goals and the JP Morgan Chase mention in the chat text; what Summary, Sources, Related questions, and Work mode do; which sign-in and preferences screens are current; the two chat titles in the navigator screens; the certificate thumbnail and the screens left out; and an official logo file and the accent.

Its URL is `/projects/orbit/` (formerly `/projects/project-03`, which redirects). The open questions need answers, so `isPlaceholder` stays `true`.

**Project 04, Bonsai (supplied 2026-12-20):**
- **Name and description:** "Bonsai", "A unified platform for service businesses".
- **Logo:** `public/images/projects/project-05/bonsai-logo.png`, the user's unmodified 128 × 128 transparent PNG, used in both themes.
- **Information row:** Role: Designer, one of the team; Team: 6 designers, 4 developers; Scope: Businesses; Platforms: Web; Years: 2024.
- **Card tags:** In use, Web, 2024.
- **Card image:** the new homepage screenshot, `01-new.png` (below).
- **Live link:** "Visit: hellobonsai.com", to `https://hellobonsai.com`.
- **Accent:** `#22ad01`, the logo's green, with `#062b00` on top of it (5.2:1). Text uses `#146b00` in light mode (5.5:1 or more) and `#2fc70a` in dark mode (8.2:1 or more).
- **Information columns (figures and sources supplied by the user):** 5000+, Agencies and consultancies, Source: Bonsai database; 4.5 / 5, Ratings on G2 and Capterra, Source: Crunchbase; 406,900+, Monthly web visits, Source: Crunchbase. No source URLs supplied.
- **Image 01, Old / New comparison:** `01-old.png` (1920 × 1200) and `01-new.png` (2942 × 2014) in `public/images/projects/project-05/`, the user's unmodified screenshots of the old and new Bonsai homepage. The alt texts describe what each shows. The heading ("The homepage, before and after") and caption are a draft written from the two screenshots at the user's request (2026-12-29), awaiting approval.
- **Summary:** the four paragraphs supplied by the user, in `summary` in `src/data/projects.ts`. At the user's request (2026-12-29), What we built no longer mentions the Zoom integration or AI meeting summaries, and The result gives the rating as 4.5/5 on G2 and Capterra, matching the information columns.

**Bonsai case study (2026-12-29):** built from the user's screenshot folder "Bonsai web Feb 2024" (545 screenshots of the web app, all reviewed) and the facts above; the user's example case study guided only the storytelling order. It's in `caseStudy` in `src/data/projects.ts`: an overview, five problems (P1–P5), and five chapters (Getting started; One place for every client; From proposal to signed contract, marked as the user's part from their summary; From hours to invoice; What the client sees) with 16 numbered decisions. Each decision states the problem, the choice the screenshot shows, and why it matters, using only what the screenshots show or the user supplied. The content that was there before (image 01, the information row, columns, and summary) is unchanged.

**Images 02–24:** 23 screenshots from that folder, copied unmodified (1920 × 1200 PNG) to `public/images/projects/project-05/`, each with alt text, a heading, and a caption in `images`. `01-old.png` is the same file as "Bonsai web Feb 2024 0.png" and `01-new.png` as "Bonsai 00.png". Sources:

| Portfolio file | Source file |
|---|---|
| `02-sign-up.png` | Bonsai web Feb 2024 7.png |
| `03-onboarding-business.png` | Bonsai web Feb 2024 13.png |
| `04-onboarding-goals.png` | Bonsai web Feb 2024 19.png |
| `05-setup-checklist.png` | Bonsai web Feb 2024 22.png |
| `06-dashboard-timeline.png` | Bonsai web Feb 2024 26.png |
| `07-projects-board.png` | Bonsai web Feb 2024 151.png |
| `08-project-overview.png` | Bonsai web Feb 2024 471.png |
| `09-proposal-editor.png` | Bonsai web Feb 2024 287.png |
| `10-send-proposal.png` | Bonsai web Feb 2024 294.png |
| `11-proposal-automation.png` | Bonsai web Feb 2024 311.png |
| `12-contract-basic-info.png` | Bonsai web Feb 2024 322.png |
| `13-contract-payment.png` | Bonsai web Feb 2024 327.png |
| `14-contract-invoicing.png` | Bonsai web Feb 2024 330.png |
| `15-contract-review.png` | Bonsai web Feb 2024 333.png |
| `16-contract-signature.png` | Bonsai web Feb 2024 339.png |
| `17-time-tracker.png` | Bonsai web Feb 2024 111.png |
| `18-project-unbilled-hours.png` | Bonsai web Feb 2024 157.png |
| `19-invoice-editor.png` | Bonsai web Feb 2024 233.png |
| `20-add-unbilled-time.png` | Bonsai web Feb 2024 243.png |
| `21-client-invoice-page.png` | Bonsai web Feb 2024 246.png |
| `22-client-intake-form.png` | Bonsai web Feb 2024 376.png |
| `23-form-thank-you.png` | Bonsai web Feb 2024 383.png |
| `24-client-booking-page.png` | Bonsai web Feb 2024 78.png |

**Open questions:** listed in `confirm` fields in the case study, which show on the local development server only (dashed red "To confirm" boxes) and never in the build. They cover: which screens the user designed; approval of image 01's drafted heading and caption; the date of the new homepage, which mentions Bonsai MCP; missing research, metrics, and dates; publishing rights, since sample emails in the screenshots contain "mobbin"; what onboarding answers change; whether projects move between stages by themselves; and whether clients can accept, sign, and pay without an account (the client invoice page says they "can log in to manage payments").

Its URL is `/projects/bonsai/` (formerly `/projects/project-05`, which redirects). Image 01's drafted heading and caption need approval and the open questions need answers, so `isPlaceholder` stays `true`.

**Project 05, MacroFactor (supplied 2026-12-30):** a live project (type `live-project`), from the user's folder `~/Documents/MacroFactor ios Aug 2026` (335 iOS screenshots, 1179 or 1180 × 2556, all reviewed) and the user's statement that their contribution was the landing page and onboarding. Apart from the information row and The result (supplied 2026-12-30), the story is written from what the screens show; nothing about research or other outcomes is claimed.
- **Name and description:** "MacroFactor", "A nutrition app that adapts to your metabolism" (written from the screens: "Master your metabolism", the expenditure estimate).
- **Logo:** `public/images/projects/macrofactor/macrofactor-logo.png`, a 192 × 192 px crop of the black MF mark on white from source screen 36 (the account screen). No logo file was supplied, so an SVG is still wanted. `logo.background` is white, so the card and detail page show it on a white tile.
- **Information row:** Role: Designer, one of the team; Team: 3 Designers; Years: 2025 (supplied 2026-12-30); Scope: Nutrition; Platforms: iOS (the folder and the screens).
- **Live link (supplied):** "Visit: macrofactor.com", to `https://macrofactor.com/`.
- **Card tags:** In use, iOS, Onboarding.
- **Card image:** the welcome screen, `01-welcome.png`.
- **Accent:** black and white, the app's own colors: `#000000` with white on it in light mode, `#ffffff` with black on it in dark mode; tag and link text in black or white to match (21:1). A draft until the user confirms it.
- **Information columns:** from the screens: 3 steps (Basics, Goal, Program); Day 3 (the First 30 days screen); 7 days (the free trial on the plan choice).
- **Summary:** The problem and What we built are written from the screens and cover only the welcome screen and onboarding. My part is the user's wording: "My contribution was the landing page and onboarding." The result is the user's wording (2026-12-30): "The landing page and onboarding screens, increased conversion rate by 23%."

**MacroFactor case study (2026-12-30):** the landing as a group of three phones above the information columns (the welcome screen and the two product-tour screens that reuse its layout), then "Three jobs for the first five minutes" (J1 Collect what the plan is built on; J2 Make the numbers believable; J3 Earn the plan choice) instead of "The problems", and five chapters following the app's own steps: Basics, Goal, and Program (tagged "My part"), Account, and Day one (where onboarding hands over to the dashboard; not tagged). Entries: five decisions and six flows, shown as rows of three phones, pairs, or one phone beside its text (spotlight), so the arrangement differs from Beamo's and Bonsai's. Images 01–24 are copied unmodified from the folder:

| Portfolio file | Source file |
|---|---|
| `01-welcome.png` | MacroFactor ios Aug 2026 0.png |
| `02-master-your-metabolism.png` | MacroFactor ios Aug 2026 29.png |
| `03-log-foods-faster.png` | MacroFactor ios Aug 2026 30.png |
| `04-lets-get-started.png` | MacroFactor ios Aug 2026 1.png |
| `05-sync-health.png` | MacroFactor ios Aug 2026 2.png |
| `06-height.png` | MacroFactor ios Aug 2026 7.png |
| `07-weight.png` | MacroFactor ios Aug 2026 9.png |
| `08-weight-history.png` | MacroFactor ios Aug 2026 11.png |
| `09-body-fat.png` | MacroFactor ios Aug 2026 13.png |
| `10-expenditure-chat.png` | MacroFactor ios Aug 2026 16.png |
| `11-testimonials.png` | MacroFactor ios Aug 2026 17.png |
| `12-how-did-you-learn.png` | MacroFactor ios Aug 2026 19.png |
| `13-goal-step.png` | MacroFactor ios Aug 2026 20.png |
| `14-choose-goal.png` | MacroFactor ios Aug 2026 22.png |
| `15-target-and-rate.png` | MacroFactor ios Aug 2026 24.png |
| `16-goal-summary.png` | MacroFactor ios Aug 2026 26.png |
| `17-program-step.png` | MacroFactor ios Aug 2026 28.png |
| `18-what-you-get.png` | MacroFactor ios Aug 2026 31.png |
| `19-serious-about-science.png` | MacroFactor ios Aug 2026 32.png |
| `20-choose-a-plan.png` | MacroFactor ios Aug 2026 33.png |
| `21-create-account.png` | MacroFactor ios Aug 2026 36.png |
| `22-first-30-days.png` | MacroFactor ios Aug 2026 39.png |
| `23-health-privacy.png` | MacroFactor ios Aug 2026 41.png |
| `24-dashboard.png` | MacroFactor ios Aug 2026 42.png |

Not used: the other onboarding screens that repeat a step's layout (sex, birth date, the step list between questions, the second testimonial and goal screens, the second plan screen); every screen showing the capture account's email address (37, 38, 289, 292–299, 330–332); and the main app after the dashboard (logging, AI and barcode logging, recipes, strategy, expenditure, weigh-ins, settings, widgets, and so on), which is outside the stated contribution. The folder has no screens of the Program questions themselves and none of macrofactor.com.

**MacroFactor open questions:** in `confirm` fields, shown on the local development server only. They cover: whether "landing page" means the in-app welcome screen or macrofactor.com; whether the screenshots, which look like captures of the live app rather than design files, may be published as the user's work, with permission; the "What we built" heading; rights to the testimonial and food photos; an SVG logo and the accent colors; the missing Program question screens; and whether the plan choice was part of the onboarding work.

Its URL is `/projects/macrofactor/` (formerly `/projects/project-06`, which redirects). The open questions need answers, so `isPlaceholder` stays `true`.

**Project 06, The Athletic (supplied 2026-12-30):** a live project (type `live-project`), from the user's folder `~/Documents/The Athletic web Aug 2022` (219 web screenshots, 1920 × 1200, all reviewed; an identical copy is in `~/Downloads/Live portfolio projects/`) and the metadata the user supplied. The user's contribution was limited to minor layout arrangements and web copy, so the case study describes the site as the screens show it and claims no strategy, research, overall design, or development; no chapter is tagged "My part".
- **Name and description:** "The Athletic", "A subscription site for sports journalism" (written from the screens).
- **Logo:** `public/images/projects/the-athletic/the-athletic-logo.png`, 397 × 397 px: the "A" mark from source screen 213 (the legal policies page), where it sits over a dark crowd photo; the photo was dropped and the mark kept as white on black. No logo file was supplied, so an official file is still wanted. `logo.background` is black, so the card and detail page show it on a black tile.
- **Information row (supplied 2026-12-30):** Role: Designer; Team: Unknown; Scope: Sports; Platforms: Web; Years: 2023.
- **Live link (supplied):** "Visit: theathletic.com", to `https://theathletic.com/`.
- **Card tags:** In use, Web, Sports.
- **Card image:** the signed-out homepage, `01-home.png`.
- **Accent:** `#be4342`, the site's Subscribe red, with white on it (5.2:1), in both themes. Text uses `#a63a39` in light mode (5.8:1) and `#e05751`, the site's lighter button red, in dark mode (5.1:1). A draft until the user confirms it.
- **Information columns:** from the screens: $1/month (the subscribe offer); 5 friends (guest passes); 4 dialogs (cancellation).
- **Summary:** The problem and What the site does are written from the screens; "What we built" is retitled "What the site does" (`whatWeBuiltHeading`) so it doesn't suggest the user built the site. My part is the user's wording: "My contribution was limited to minor layout arrangements and web copy." The result is a draft: "The Athletic is live at theathletic.com."

**The Athletic case study (2026-12-30):** the signed-out homepage as one framed image under a title and text above the information columns, then "What the words have to do" (W1 Say what the subscription is for; W2 Make a big site feel like yours; W3 Be plain about money; W4 Always offer a next step) instead of "The problems", and six chapters: Front page, Join, Read, Follow, Share, and Leave. Entries: five decisions and three flows. To differ from Bonsai's and the other projects' arrangements, the setup and cancellation flows use the new `steps` layout (one screen at a time, with numbered step buttons and Previous / Next); the rest use pairs, a full-width frame above a pair, and a single frame. Images 01–24 are copied unmodified from the folder:

| Portfolio file | Source file |
|---|---|
| `01-home.png` | The Athletic web Aug 2022 0.png |
| `02-most-popular.png` | The Athletic web Aug 2022 6.png |
| `03-real-time.png` | The Athletic web Aug 2022 7.png |
| `04-subscribe-offer.png` | The Athletic web Aug 2022 30.png |
| `05-create-account.png` | The Athletic web Aug 2022 13.png |
| `06-how-did-you-hear.png` | The Athletic web Aug 2022 18.png |
| `07-welcome.png` | The Athletic web Aug 2022 20.png |
| `08-choose-teams.png` | The Athletic web Aug 2022 23.png |
| `09-choose-leagues.png` | The Athletic web Aug 2022 27.png |
| `10-following-home.png` | The Athletic web Aug 2022 29.png |
| `11-article.png` | The Athletic web Aug 2022 51.png |
| `12-story-feedback.png` | The Athletic web Aug 2022 54.png |
| `13-feedback-thanks.png` | The Athletic web Aug 2022 75.png |
| `14-not-found.png` | The Athletic web Aug 2022 164.png |
| `15-following-feed.png` | The Athletic web Aug 2022 76.png |
| `16-match-stats.png` | The Athletic web Aug 2022 83.png |
| `17-podcasts.png` | The Athletic web Aug 2022 115.png |
| `18-guest-pass.png` | The Athletic web Aug 2022 130.png |
| `19-gift.png` | The Athletic web Aug 2022 165.png |
| `20-student-discount.png` | The Athletic web Aug 2022 174.png |
| `21-before-you-cancel.png` | The Athletic web Aug 2022 150.png |
| `22-cancel-offer.png` | The Athletic web Aug 2022 151.png |
| `23-cancel-reason.png` | The Athletic web Aug 2022 152.png |
| `24-confirm-cancellation.png` | The Athletic web Aug 2022 154.png |

Not used: near-duplicates (the homepage scrolled to other sections, repeated comment, schedule, and standings views, a second sign-in, and the "Finishing up..." screen); every screen showing the capture account's email address or filled-in personal details (sign-up 14–17, guest pass 131–133, account and settings 144–149 and 155–156, log-in and password reset 157–159, gift checkout 167–173, and the support request 203); the reply and comment threads (55–74), which show readers' names and comments; and pages outside the reader experience: careers, the code of conduct, editorial guidelines, press, the help centre, gift redemption, and the legal policies (178–218).

**The Athletic open questions:** in `confirm` fields, shown on the local development server only. They cover: which pages, sections, or lines were the user's, so chapters can be tagged; Years (2023) against screenshots dated August 2022; whether the screenshots, which look like captures of the live site from a test account, may be published as part of the user's work, with permission; outcomes for The result; the "What the site does" heading; rights to the news photos, writers' names and photos, club crests, podcast covers, and readers' quotes; whether the guest-pass link in screen 18 should be blurred; and an official logo file and the accent.

Its URL is `/projects/the-athletic/` (formerly `/projects/project-07`, which redirects). The open questions need answers, so `isPlaceholder` stays `true`.

**Replacing a project's placeholders:** edit its entry in `src/data/projects.ts`; no component changes are needed.

| Field | Content | Status, all except Project 04 |
|---|---|---|
| `logo` | Logo file, with an optional dark-theme version and an optional `background` tile color, which shows the logo in its own colors on that color | TBD |
| `name` | Project name | TBD |
| `description` | What the product is. Also shown on the homepage card | TBD |
| `cardImage` | Optional image for the homepage card, shown at 16:10 from its top edge | TBD |
| `role`, `team`, `scope`, `platforms`, `years` | The information row | TBD |
| `liveUrl` | Address of the live product, live projects (04–06) only. Opens in a new tab; until supplied, the page shows "Live product link coming soon" without a link | TBD |
| `liveLabel` | Optional text for the live link; otherwise it reads "View live product" | TBD |
| `accent` | Optional project colors for light and dark mode, each with `fill` (card hover line, and behind the number and logo), `onFill` (the number and logo on it), and `text` (card tags and the live link on hover). Without it, the site's colors are used. The card redraws the logo's shape in `onFill`, so the logo file needs a transparent background. Optional `tagText` and `tagBackground` color the card's tags | TBD |
| `images` | Ordered list of screenshots, about eight to ten at most without a case study; a case study can take more (Bonsai has 24). Each has `src` (ideally at least 2400px wide), `alt` (description for screen readers), an optional `note` (text above the image), `heading` (a short title), and `caption` (below the heading: what it shows or what problem it solves). Numbers come from the order. For an Old / New comparison, `comparison` replaces `src` and `alt`, with an `old` and a `new` version that each have their own; the pair shares the heading and caption. A comparison of two other views can set `labels` (such as Student / Tutor), `toggleLabel`, and `shownFirst` | TBD: one placeholder each |
| `imageGroup` | Optional `title`, `text`, and `layout` (`phones`) for the images above the information columns, shown as one group (Subtrack) | TBD |
| `highlights` | The three information columns, left to right. Each has a `heading`, `text` (a sentence or two), and a short `label` | TBD: marked placeholders |
| `summary` | One paragraph per entry under "To cut the long story short": `problem`, `whatWeBuilt`, `myPart`, `result`. The lead line and the four headings are the user's wording (2026-12-19) and fixed in the layout, except that an optional `whatWeBuiltHeading` retitles "What we built" (Beamo, Subtrack, and Orbit: "What I have designed so far"; The Athletic: "What the site does") | TBD: marked placeholders |
| `caseStudy` | Optional case study after the summary: `overview` (paragraphs), optional `problemsTitle` and `problemsIntro` (instead of "The problems"), `problems` (`id`, `title`, `text`), and `chapters`, each with `id`, `step` (short journey name), `title`, `intro`, optional `mine` (the user's own part), and `decisions`. A decision has `title`, an optional `kind` (`decision` by default, `challenge`, or `flow`, each numbered on its own), `problem`, `choice`, and `why` (a flow has `text` paragraphs instead), optional `answers` (problem ids), `audience` (`students`, `tutors`), `sequence` (steps with `label` and optional `text`, drawn as a small diagram), and `callouts` (`label`, `text`), an optional `layout` (`phones`: one to three phone screens; `spotlight`: one phone screen beside the text; `steps`: a flow's screens one at a time, with numbered step buttons), and `images` (up to four, or more with `steps`): positions in `images`, counted from 1. Its images must be the last ones in `images`, in order. Optional `confirm` questions, per decision or for the whole case study, show only on the local development server | TBD |

Put files in `public/images/projects/<slug>/`. When an entry is fully confirmed, set `isPlaceholder` to `false`, which removes "(placeholder)" from the page title and lets search engines index the page.

Apart from the Beamo, Subtrack, Orbit, Bonsai, MacroFactor, and The Athletic details above, none of this content is real, so replace each entry with confirmed content, or remove it, before launch. The same pushing decision applies.

## Site content

| Item | Status |
|---|---|
| Positioning | Product Designer & Developer |
| Display name | Samuel Kelechi |
| Location shown in the header clock | Lagos, Nigeria. The time uses the IANA timezone `Africa/Lagos`. |
| Introduction and bio | Supplied (2026-12-13). The homepage "Get to know me" section (`#about`) shows the heading and the user's one-line introduction, then the "02 / Background" bar (`#background`) with the user's four-paragraph background copy, verbatim, in `src/components/About.astro`. |
| Approach | Supplied (2026-12-13): the user's five-step product cycle, shown in `#approach` with the hint "My product cycle": Understand, Question, Explore, Build, and Refine, each with a paragraph of the user's copy (updated 2026-12-13). The exact text lives in the `cycle` array in `src/components/About.astro`. |
| Principles | Supplied (2026-12-13): six principles with titles and body text, shown as flip cards in `#principles` with the hint "My torch light": 01 Think critically, always. 02 Simplicity & clarity over complexity. 03 Stay on the details. 04 Stay curious, stay teachable. 05 Purpose before polish. 06 Take ownership. Each card's back also ends with the user's closing line ("Curiosity killed the cat. Thank God I am human." and so on). The exact text lives in the `principles` array (`title`, `body`, `aside`) in `src/components/About.astro`. |
| Life away from career | Supplied (2026-12-30): every picture file on the user's Desktop, nine in all (there are no subfolders), shown as the gallery in `#away-from-career`. The files were copied unchanged (byte for byte) to `public/images/away/` with lowercase, hyphenated names; the Desktop originals weren't changed. **Captions** are the user's own filenames, with the formatting cleaned up and the meaning kept: the extension dropped, the first word capitalized, and the club's name capitalized ("Manchester united for life" became "Manchester United for life"). In display order: Fitness enthusiast, Gamer and reader, Food lover, Manchester United for life, Pet lover, The snookers guy, Tennis player, The poet, Un-nerdy nerd. **Alt text** describes only what each photo shows; The poet's alt text transcribes the poem on the card ("JUST WITHIN", signed "© Samuel Kelechi", on a YourQuote.in card). No other captions or personal details were added. The section bar's hint, "The rest of me", is the user's (2026-12-30). Photos, captions, alt text, and the original filenames are in `src/data/away.ts`. Worth checking: "Manchester United for life" is a fan-made wallpaper showing the club crest and two players, "Tennis player" shows other people and an umbrella sponsor's name, and "Pet lover" partly shows a person; the wallpaper is also a large PNG (about 2.3 MB), which loads only when it's scrolled near. |
| Tools | Introduction supplied (2026-12-16): the heading "The things I tinker with" and its body copy (replaced by the user 2026-12-20), verbatim, in `src/components/Tools.astro` (`#tools`). The nine tools (2026-12-16) are listed under [Tools](#tools). |
| Contact details and social links | Contact email supplied (2026-12-14): `samuelkelechinwankwo@gmail.com`, used by the contact modal's "Email me directly" link and the footer email, which share one link with the subject "Portfolio inquiry" (`CONTACT_EMAIL` and `CONTACT_MAILTO` in `src/data/contact.ts`). Footer supporting line (2026-12-17): "Product Designer and Developer". Social links (supplied 2026-12-30), as `href` in `socialProfiles` in `src/data/contact.ts`, in this order: LinkedIn, `https://www.linkedin.com/in/samuel-kelechi-223bb726b` (also the My CV page's LinkedIn row); GitHub, `https://github.com/Samuel-Kelechi`; X, `https://x.com/SamuelKelechi_`; and Substack, `https://substack.com/@samuelkelechi?utm_source=share&utm_medium=android&r=8dcgvm` (the share link as supplied, tracking parameters included). Instagram and Facebook were removed, with their icon files (user request, 2026-12-30). Icon sources, all official (2026-12-17), in `public/images/social/` unless noted: LinkedIn, the unmodified black and white [in] logos from [LinkedIn's brand site](https://brand.linkedin.com/in-logo), whose rules allow them in a row of social icons; GitHub, the files in `public/images/tools/`; X, the logo path from x.com's own page, as black and white SVGs (X's brand toolkit page blocks automated downloads); Substack, the "Download logo" file from [Substack's brand page](https://substack.com/brand), cropped to the mark's edges and resized; the footer shows it black or white, like the other icons (2026-12-17). Footer bottom bar (2026-12-17): "© 2026 samuelkelechi" and "Anything is possible." |
| CV ("My CV" on the site, 2026-12-21) | Partly supplied (2026-12-21), in `src/pages/resume.astro` at `/resume/` (URL unchanged): name "Samuel Kelechi", role "Product Designer & Developer", the Summary paragraph verbatim, location "Lagos, Nigeria", and the contact email (the shared `CONTACT_MAILTO` link). Also supplied (2026-12-21): the website `samuel-kelechi.netlify.app` (links to `https://samuel-kelechi.netlify.app`), "5 years in product design (since 2021)", "Consumer fintech, health-tech, ed-tech, B2B, SaaS and other business models", Skills (one Design group of 16), and Tools in five groups (Design, Build with AI, Code, Data & Hosting, Team work). Experience (2026-12-22): five roles in the order supplied, all verbatim: "Product Designer | Freelance, Remote" (January 2024 - Present, five bullets); "Product Designer/Finance Officer | Renmoney MFB, Ikoyi, Lagos" (April - December 2023, four); "Legal Associate | Tsumba & Tsumba LP, Ikoyi, Lagos" (January - March 2023, three); "Business Analyst & Researcher | Silknotton Ltd, Remote" (January 2022 - December 2024, three); "Jnr. Product Designer | PayFlux Technologies, Remote" (November 2021 - August 2022, four). Education (2026-12-22): four entries in the order supplied, verbatim: Nigerian Law School, Port -Harcourt, Nigeria, (B.L) Law, February 2024 - November 2024, (Second-Class Upper); University of Calabar, Calabar, Nigeria, (LL.B) Law, September 2017 - January 2023, (Second-Class Upper); Google Product Design (UI/UX), Remote, Google Certified, September 2021 - January 2022; Beryl Comprehensive College, Port -Harcourt, Nigeria, SSCE, September 2009 - June 2015. Languages (2026-12-21): English, Native & very fluent; Igbo, Native & very fluent; Dutch, Writing, reading & basic speaking. The contact rows, experience, skills, tools, languages, and education are listed in `src/data/cv.ts`. LinkedIn: shown as plain text until the profile URL is supplied; it reads the LinkedIn entry in `src/data/contact.ts`, shared with the footer. Other sections: TBD. Intro (2026-12-22), below the heading, verbatim: "Yes, I have a CV too. Apparently, building cool things isn't enough. You need documentation." PDF (2026-12-22): "Download PDF" downloads `Samuel-Kelechi-CV.pdf`, printed from the page itself, so it carries the same content (see `docs/TECHNICAL_ARCHITECTURE.md`, CV PDF). The page stays `noindex` until the CV is complete. |
| Portrait, logo, or other identity assets | Portrait supplied (2026-12-13): `public/images/samuel-kelechi-portrait.jpeg`, a 944 × 1035 copy of the user's photo, shown uncropped in the Background part with the alt text "Portrait of Samuel Kelechi." Favicon (2026-12-31): an "SK" monogram from the user's initials, at the user's request (design in `docs/DESIGN_SYSTEM.md`, Favicon). The header wordmark is unchanged. Logo and other identity assets: TBD. |
| Hero insights | 11 facts and 9 quotes in `src/data/insights.ts`, each with its source URL, checked on 2026-12-12. Sources aren't shown on the page. Add only entries checked against a source, and keep quotes verbatim. These replace the earlier line "Take your time and explore". |
| The Playground | Built 2026-12-23 at `/playground/` (header, mobile menu, and footer link there). Games are listed in `src/data/games.ts`; only playable games get a card. The Playground intro is the user's copy (supplied 2026-12-23, replaced 2026-12-27), verbatim in `src/pages/playground/index.astro`. **Easy Teasy** (game 01, `/playground/the-nine/`): title from the user (renamed from "The Nine" on 2026-12-23; the URL keeps the first name so existing links work). The streak rule is the user's (2026-12-28: a wrong answer no longer resets the streak; only losing the last life does), and so is the 20-minute refill time (2026-12-28; it was nine minutes). Easy Teasy's card summary and facts, its instructions (including the sentence about the 60-second clock, added 2026-12-27, the streak wording, revised 2026-12-28, and the refill sentences, revised the same day), and its in-game messages were written by Claude from the user's rules and can be reworded. Question bank: 60 original brain teasers written by Claude and checked by hand and by build-time validation, 12 in each category (logic, patterns, wordplay, numbers, lateral thinking), in `src/games/the-nine/bank/`. The format allows up to 1,000. **Word Craft** (game 02, `/playground/word-craft/`; built 2026-12-23 as Word Shuffle, renamed 2026-12-26): title, rules, and scoring from the user. The seven numbered rules on its page follow the user's list, with small additions by Claude (three-letter minimum, when the clock starts, what happens when it runs out, points). Its card summary and facts, intro line, and in-game messages were written by Claude and can be reworded. Base words: 85 chosen by Claude, in `src/games/word-craft/bank.ts` (add more there; rules in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#word-craft)). Answers are checked against the public-domain ENABLE word list. **Cluez** (game 03, `/playground/cluez/`; built 2026-12-26 as Cluezy and renamed by the user the same day): title, the five numbered rules on its page, the closing line "What do you think it is?", and scoring from the user. Its intro line, card summary and facts, start-panel text, and in-game messages were written by Claude and can be reworded. Results headings (2026-12-26, in `src/games/cluez/messages.ts`): the user's six examples, used verbatim and sorted into groups by result, plus more written by Claude in the same tone. Question bank: 105 original description questions written by Claude from facts that can be checked, 15 in each subject (animals, the human body, space, nature, science, objects, everyday life), each with four options and a short explanation, in `src/games/cluez/bank/` (add more there; format in `src/games/cluez/types.ts`). **X & O** (game 04, `/playground/x-and-o/`; built 2026-12-27): title, rules, scoring (100 points a win), and the X and O colors' role from the user. Its intro line, the five numbered rules on its page, card summary and facts, panel text, and result messages were written by Claude from the user's requirements and can be reworded; the messages are in `src/games/x-and-o/messages.ts`. **Scrabool** (game 05, `/playground/scrabool/`; built 2026-12-28 as Bible Scrabble, renamed Scrabble by the user the same day, when the Bible-only words and verse references were replaced by general English words with definitions, then renamed Scrabool by the user, also that day): title, rules (board, turns, timer, scoring, end of match), the English word rule, showing a definition for each word, the computer's "Thinking…" pause (20–50 seconds, set by the user later on 2026-12-28), the latest-play highlight, showing only the latest play in the side panel, arranging the rack (Shuffle and moving tiles) on either player's turn (2026-12-29), saving and pausing with the Resume game and Start new game choices, and encouraging result messages from the user. The tile distribution and values are the standard SCRABBLE® ones, attributed in `src/games/scrabool/tiles.ts`. The words (ENABLE, public domain) and definitions (Princeton WordNet 3.1, used under its license, with its credit on the page) come from published datasets, not from Claude; sources and counts in `src/games/scrabool/dictionary/README.md`. The page intro, start-screen rules and controls (including the line on the computer's 20 to 50 seconds), card summary and facts, the credit line, the Paused box text, and in-game messages were written by Claude and can be reworded. Result headlines and the line on how the visitor played (2026-12-28, in `src/games/scrabool/messages.ts`) were written by Claude from the user's brief; the rules for choosing them are in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#scrabool). **Bible Rebus** (game 06, `/playground/bible-rebus/`; built 2026-12-28): title, the four start-screen rules (the user's wording, with a sentence on Show answer and Skip added to the third by Claude), typed answers with no options, hints, skipping after a hint or Show answer, shuffled runs without repeats, the completion message, and the three example clues (a briefcase for Job, a check mark for Mark, a mountain + SIN + AI for Mount Sinai, with the user's Mount Sinai hint, "Where Moses went to speak with God.") from the user. The other puzzles, every clue composition, the 54 drawings, hints, explanations, accepted alternates, accolades and encouraging messages, the page intro, card summary and facts, and the panel text were written by Claude and can be reworded. They're original: not from any published puzzle collection, and none of the messages is presented as a Bible quotation. The harder difficulty (2026-12-29: more layered clues, a balanced range with most puzzles moderately challenging, hints that give about half a clue, no difficulty labels) is the user's brief; the reworked clues and hints, and the six new puzzles (Leviticus, Micah, walking on water, daily bread, the wise men, born again), were written by Claude. Puzzle bank: 85 puzzles (22 books, 19 people, 12 places, 15 events, 17 other subjects) in `src/games/bible-rebus/bank/`, with the messages in `src/games/bible-rebus/messages.ts`; how to add puzzles is in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#bible-rebus). |

## Tools

The user's nine tools, in display order. Names, categories, and descriptions are the user's exact copy, supplied 2026-12-16; the descriptions live in `src/data/tools.ts`. Cards show only the logo and name, and the category and description are in each card's popover.

| # | Name | Category | Logo in `public/images/tools/` | Logo source |
|---|---|---|---|---|
| 1 | Figma | Design & Product | `figma.svg` | Asset pack on [Figma's brand page](https://www.figma.com/using-the-figma-brand/) |
| 2 | FigJam | Design & Product | `figjam.svg` | The FigJam icon in the product menu on [figma.com](https://www.figma.com/figjam/). Figma's asset pack has no FigJam logo. |
| 3 | Astro | Development & Engineering | `astro-on-light.svg`, `astro-on-dark.svg` | [Astro press page](https://astro.build/press/) |
| 4 | VS Code | Development & Engineering | `vscode.svg` | [VS Code brand page](https://code.visualstudio.com/brand) |
| 5 | Claude Code | Development & Engineering | `claude.svg` | The Claude symbol from [Anthropic's press kit](https://www.anthropic.com/press-kit). The kit's Claude Code logo is this symbol with the name beside it, with no icon of its own. |
| 6 | Github | Development & Engineering | `github-on-light.svg`, `github-on-dark.svg` | [GitHub brand page](https://brand.github.com/foundations/logo) |
| 7 | Netlify | Development & Engineering | `netlify-on-light.svg`, `netlify-on-dark.svg` | [Netlify brand assets](https://www.netlify.com/about/#brand-assets) |
| 8 | ChatGPT | AI & Automation | `chatgpt-on-light.svg`, `chatgpt-on-dark.svg` | The OpenAI Blossom from [OpenAI's brand page](https://openai.com/brand/). The ChatGPT pack only has the symbol with the name beside it. |
| 9 | n8n | AI & Automation | `n8n.svg` | [n8n brand guidelines](https://guidelines.n8n.design/) |

The logos are trademarks of their owners, used unmodified to identify the tools. Keep them that way: don't recolor, crop, or redraw them. OpenAI's file includes required clear space.

## Case Studies

Preserve the existing portfolio content. **Completeness check needed:** these four were named during planning, and the user must confirm whether there are others.

| Case study | Copy | Assets | Permission to publish |
|---|---|---|---|
| Subtrack | Draft, Project 02 (above) | 16 screens and the logo, from the user's Subtrack folder | TBD: see the open questions |
| Orbit | TBD | TBD | TBD |
| Beamo | TBD | TBD | TBD |
| Polaris Design System | TBD | TBD | TBD |

- [ ] User confirms the list is complete
- [ ] User confirms the display order
- [ ] User supplies the existing copy and assets

## Live Projects

This section covers personal and client work. The number of projects is TBD. Copy the matching template for each real project.

### [PLACEHOLDER] Personal project

- **Name:** TBD
- **Type:** Personal
- **Live URL:** TBD
- **Summary:** TBD
- **User's role:** TBD
- **Tools or technology:** TBD
- **Date or status:** TBD
- **Images and alt text:** TBD
- **Ready to publish:** No

### [PLACEHOLDER] Client project

- **Name:** TBD
- **Type:** Client
- **Client name, and whether it can be shown:** TBD
- **Live URL:** TBD
- **Summary:** TBD
- **User's role:** TBD
- **Tools or technology:** TBD
- **Date or status:** TBD
- **Images and alt text:** TBD
- **Client permission to publish:** TBD
- **Ready to publish:** No
