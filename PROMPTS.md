# AI Usage Log

This file documents the AI prompts used during the development of the
ABTalks redesign during the hackathon.

## Prompt 01 — Product Architecture
You are the lead product designer and frontend architect for a 48-hour
mobile-first hackathon project.
We are redesigning ABTalks, a 60-day coding challenge for Indian college
students.
The required routes are exactly:
/
/dashboard
/day/12
The app will be evaluated primarily at 390px mobile width.
Product concept:
ABTalks should not feel like a generic coding challenge tracker.
The core product idea is:
"60 Days of Proof"
Students aren't merely maintaining a streak. They are accumulating visible
evidence that they can build, ship, and communicate their work.
The core loop is:
LEARN → BUILD → PROVE → REMEMBER → REFLECT → GROW
The experience should make a student feel that their 60 days are becoming
a career portfolio.
Important emotional moments to design for:
1. A student who has never heard of ABTalks.
2. Starting Day 1 with zero progress.
3. Returning to the dashboard during an active streak.
4. Completing today's challenge.
5. Missing a day without feeling punished.
6. Looking back and realizing how much they have improved.
Design direction:
- Premium modern mobile product.
- Editorial typography.
- Strong hierarchy.
- Minimal visual noise.
- High-quality spacing.
- Subtle motion.
- Avoid generic SaaS gradients.
- Avoid excessive cards.
- Avoid dashboard clutter.
- Avoid looking like an existing ed-tech platform.
- Prioritize 390px mobile width.
- Desktop should be a secondary responsive layout.
Do NOT write the application yet.
First produce:
1. Information architecture.
2. Component hierarchy.
3. Visual design system.
4. Data model for mocked challenge/student data.
5. Interaction model for the three required routes.
6. Three specific UI concepts for the "60 Days of Proof" idea.
Do not add features outside the scope yet.

## Prompt 02 — Initial Implementation

Now implement the approved architecture.
Requirements:
- React + Vite.
- React Router.
- Tailwind CSS.
- Lucide React icons.
- No backend.
- Use realistic local mock data.
- Create exactly these routes:
/
/dashboard
/day/12
Build reusable components rather than putting everything in App.jsx.
Create a clean component structure such as:
src/
  components/
  pages/
  data/
  lib/
The landing page must communicate the value of the 60-day challenge within
the first viewport.
The dashboard must prioritize:
- Current streak
- Today's challenge
- Overall progress
- Career/evidence progress
- Achievements
- Journey history
The Day 12 page must allow the user to:
- Understand the task
- See what they need to build
- See definition-of-done criteria
- Enter a GitHub repository/commit
- Enter a LinkedIn post
- Submit proof
- See a satisfying completion state
Also implement realistic states for:
- Day 1 / no streak
- Missed day
- Empty profile
- Completed day
Do not add authentication or a production backend.
Make the interface feel like a polished product, not a hackathon prototype.
Before finishing, test every route at approximately 390px width.

## Prompt 03 — Mobile UX Review
┌──────────────────────────────┐
│                              │
│  DAY 12 OF 60                │
│                              │
│  ████████████░░░░░░          │
│                              │
│  12 BUILDS                   │
│  8 SKILLS                    │
│  11 PROOFS                   │
│                              │
│  ─────────────────────────   │
│                              │
│  YOUR JOURNEY REMEMBERS      │
│                              │
│  Day 3                       │
│  "Backend feels difficult."  │
│                              │
│             ↓                │
│                              │
│  Today                       │
│  First REST API shipped. ✓  │
│                              │
└──────────────────────────────┘

## Prompt 04 — Refinement

We now have a functioning mobile-first ABTalks landing page.

Do NOT rewrite the application from scratch.
Do NOT change the technology stack.
Do NOT add authentication or backend functionality.

We are entering the visual refinement phase.

The product concept is:

ABTalks — 60 Days of Proof

Core message:
"Stop maintaining streaks. Accumulate evidence."

The goal is to make this feel like a polished, intentional mobile product
rather than an AI-generated landing page.

Target viewport: 390px.

Make these improvements:

1. HERO
Strengthen the first-viewport hierarchy.

The primary message should immediately communicate:
- 60-day challenge
- building real things
- public proof of work

Keep the existing "Stop maintaining streaks. Accumulate evidence." idea,
but improve typography, spacing, line length and hierarchy.

The primary CTA should be visually dominant.

2. PROOF LOOP
Redesign the current Learn / Build / Prove section into a more intentional
three-step journey:

01 LEARN
Understand the concept.

02 BUILD
Ship something yourself.

03 PROVE
Show it publicly.

Use subtle visual connectors/arrows between the steps.

3. PROOF MATRIX
The existing ProofMatrix component should become one of the signature
visual elements of the product.

Create a compact 60-day contribution-style matrix.

Each completed day should visually represent one piece of evidence.

Use realistic mocked data.

Make it feel like:
"GitHub contribution graph meets personal career progress."

4. WHY ABTALKS
Refine this section around three outcomes:

BUILD
Build real things.

PROVE
Publish your work.

BECOME
Leave with a public engineering portfolio.

5. BOTTOM NAVIGATION
Replace "Pitch" with "Home".

Use:
Home
Progress
Today

Keep the navigation mobile-first and fixed to the bottom.

6. VISUAL SYSTEM
Preserve the existing black/near-black and warm gold identity.

Improve:
- typography hierarchy
- spacing rhythm
- card proportions
- borders
- icon alignment
- button height
- section spacing
- mobile readability

Avoid:
- excessive gradients
- excessive rounded cards
- generic SaaS UI
- unnecessary animations
- excessive text

7. IMPORTANT
Do not modify the required routes:

/
/dashboard
/day/12

After implementation, test the landing page specifically at 390px width.

Do not implement Breeth yet.

Focus only on making the landing page visually excellent.

## prompt 05 -

Do one final refinement pass on the ABTalks landing page.

Do NOT rebuild the page.
Do NOT change the overall visual identity.
Do NOT add new features.

The current design is strong. Preserve the black/near-black background,
warm gold accent, serif display typography, mobile-first layout, and
Home / Progress / Today bottom navigation.

Make ONLY these changes:

1. LANDING HEADER

The current "0/60" indicator is confusing on a public landing page because
the visitor has not started the challenge.

Replace it with a neutral indicator such as:

"60 DAYS"

or remove the indicator entirely.

Do not imply that the visitor already has progress.

2. HERO COPY

Replace the current supporting copy with clearer student-focused language:

"60 days of building real things, sharing your work, and creating proof
you can show recruiters."

Keep the headline:

"Stop maintaining streaks.
Accumulate evidence."

Keep the primary CTA visually dominant.

3. PROOF LOOP

Simplify the language.

Use exactly:

01 — LEARN
Understand today's concept.

02 — BUILD
Turn the concept into something real.

03 — PROVE
Ship it and show your work.

Avoid jargon such as:
- primitives
- architectural trade-offs
- concept depth
- system constraints

The product should be immediately understandable to a college student
who has never heard of ABTalks.

4. VISUAL HIERARCHY

Make the hero feel slightly more editorial and less like a card inside
another card.

Preserve the existing colors and typography.

Reduce unnecessary borders.

Increase intentional whitespace between major sections.

5. MOBILE

The target is 390px width.

Make sure:
- headline does not feel cramped
- CTA is at least 48px tall
- body text remains readable
- bottom navigation does not overlap content
- no horizontal scrolling occurs

6. IMPORTANT

Do not touch:
- /dashboard
- /day/12
- Breeth integration
- mock data architecture
- routing

This is the final landing-page polish pass.
After completing it, stop and report what changed.

## prompt 06-

We are now moving to the second required route:

/dashboard

Do not modify the landing page unless absolutely necessary.
Do not redesign the existing visual system.

The landing page establishes the product identity:

ABTalks
60 Days of Proof

Core message:
"Stop maintaining streaks. Accumulate evidence."

Visual identity:
- near-black background
- warm gold accent
- editorial serif display typography
- restrained blue-gray supporting text
- thin borders
- minimal cards
- mobile-first at 390px

Now design and implement the Student Dashboard as the most useful screen
in the product.

IMPORTANT:
The dashboard should NOT feel like a generic fitness-style streak tracker.

The product philosophy is:

Students are not collecting streaks.
They are collecting evidence that they can build software.

The dashboard should therefore prioritize PROOF over STREAK.

-----------------------------------
DASHBOARD INFORMATION HIERARCHY
-----------------------------------

FIRST VIEWPORT:

Show:

1. Greeting
2. Current challenge position
3. Today's challenge
4. Overall proof progress

Example:

GOOD EVENING, AKASH

DAY 12 OF 60

12 BUILDS
8 SKILLS
11 PUBLIC PROOFS

Then a visually strong progress indicator.

-----------------------------------
TODAY'S BUILD
-----------------------------------

Create a prominent "Today's Build" section.

Example:

DAY 12

Build a REST API

Backend Track
~90 minutes
Intermediate

A short description.

Primary CTA:

START TODAY'S BUILD →

This must be the most obvious action on the dashboard.

-----------------------------------
YOUR PROOF
-----------------------------------

Create a strong proof summary.

Show metrics such as:

12
BUILDS

8
SKILLS

11
PUBLIC PROOFS

Do not make these look like meaningless statistics.

Use labels that communicate career evidence.

-----------------------------------
60-DAY PROOF MATRIX
-----------------------------------

Use the existing ProofMatrix component if possible.

Create a contribution-style 60-day matrix.

Use realistic mocked student data:

Days 1-11 = completed/proved
Day 12 = active
Days 13-60 = locked/upcoming

The visual should immediately communicate:

"I have already shipped 11 things."

Include a small legend.

Make it easy to tap a completed day and navigate to that challenge.

-----------------------------------
YOUR JOURNEY REMEMBERS
-----------------------------------

This is the signature product feature.

Create a section titled:

YOUR JOURNEY REMEMBERS

Use realistic mocked memory data for now.

Example:

DAY 3

"I don't think I can do backend."

↓

DAY 12

First REST API shipped.

Then:

"Some progress is worth remembering."

This is NOT the final Breeth integration yet.

Build the UI and data interface so that Breeth can later provide these
memories.

Create the component cleanly so the memory source can be replaced later.

-----------------------------------
ACHIEVEMENT / CAREER SIGNAL
-----------------------------------

Show a small section for meaningful achievements.

Examples:

FIRST API SHIPPED
7 DAY BUILDING STREAK
FIRST PUBLIC PROJECT
BACKEND BUILDER

Avoid childish gamification.

This should feel like a professional engineering portfolio.

-----------------------------------
MISSED DAY STATE
-----------------------------------

The problem statement explicitly requires handling missed days.

Design a graceful state.

Never use language such as:

"YOU FAILED"
"STREAK BROKEN"

Instead:

"You missed yesterday."

"Your progress is still here."

"Continue with today's build."

The product should encourage returning rather than punishing the student.

-----------------------------------
EMPTY PROFILE STATE
-----------------------------------

Also support a student with no progress.

Example:

YOUR JOURNEY STARTS HERE.

No builds yet.
No proof yet.

Your first piece of evidence is one build away.

START DAY 1 →

-----------------------------------
NAVIGATION
-----------------------------------

Keep the existing bottom navigation:

Home
Progress
Today

Dashboard should correspond to Progress.

The active state should clearly indicate the current section.

-----------------------------------
DESIGN REQUIREMENTS
-----------------------------------

Target viewport: 390px.

Prioritize:

- strong hierarchy
- excellent spacing
- readable typography
- thumb-friendly buttons
- minimal visual noise
- subtle interaction
- clear progress visualization

Avoid:

- generic SaaS dashboards
- excessive cards
- excessive gradients
- huge charts
- unnecessary statistics
- fake complexity

The dashboard should feel like a premium personal career-progress product.

-----------------------------------
TECHNICAL REQUIREMENTS
-----------------------------------

Keep:

React
Vite
Tailwind
React Router
Lucide React
mock JSON data

Do not add authentication.
Do not add a backend.
Do not add unnecessary dependencies.

Keep the existing route:

/dashboard

Do not break:

/
/day/12

Reuse existing components where appropriate.

Before finishing, test at 390px width.

After implementation, stop and explain:

1. What components were reused.
2. What new components were created.
3. How the memory section is structured for future Breeth integration.
4. How the missed-day and empty-profile states are represented.

## prompt-07

The landing page is complete. Do not modify it.

I need to verify the required route:

/dashboard

When I open:

http://localhost:5173/dashboard

it must render the Student Dashboard, NOT the Landing Page.

Check App.jsx and the React Router configuration.

Required routes:

/             → LandingPage
/dashboard    → DashboardPage
/day/12       → DayChallengePage

Keep the existing landing page exactly as it is.

If the DashboardPage already exists, use it.
If routing is missing, fix only the routing.

After fixing it, verify all three URLs render different pages.
Do not redesign anything.