<div align="center">

---

## ✨ At a Glance

Verve combines structured CEFR courses, dedicated grammar guides, standalone listening and writing labs, verb conjugation drills, interactive conversations, spaced-repetition vocabulary revision, and placement tests into one cohesive learning workspace.

| Curriculum & Skills            | Coverage                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------- |
| 🌍 **Playable Courses**  | **54 courses** — 9 languages × 6 CEFR tiers (`A1`–`C2`), 20 lessons per course |
| 🗣️ **Conversations**   | **231 authored scenarios** (at least 4 per CEFR level per language)                   |
| ✍️ **Verbs & Tenses**  | **144 core verbs** (16 per language across 12–14 A1–C2 tenses)                      |
| 📘 **Grammar Guide**     | **54 reference guides** (A1–C2 rules, tables, TTS examples & quick checks)           |
| 🎧 **Listening Lab**     | **54 audio labs** (normal & slow neural speech, comprehension & dictation)            |
| 📝 **Writing Studio**    | **54 writing labs** (guided drills & CEFR compositions with live rubric checks)       |
| 🎯 **Placement Tests**   | **9 full 6-band assessments** (24 questions per language, 4 per CEFR tier)            |
| 🌐 **Interface Locales** | **4 UI languages** — English, French, Arabic (full RTL), and Spanish                 |

---

## 📸 Screenshots

<table>
  <tr>
    <td width="50%" align="center">
      <strong>📊 Personalized Dashboard</strong><br /><br />
      <img src="docs/screenshots/dashboard.png" alt="Verve Dashboard" />
    </td>
    <td width="50%" align="center">
      <strong>📚 Structured Courses (A1–C2)</strong><br /><br />
      <img src="docs/screenshots/courses.png" alt="Verve Courses" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>🗣️ Interactive Conversations</strong><br /><br />
      <img src="docs/screenshots/conversations.png" alt="Verve Conversations" />
    </td>
    <td width="50%" align="center">
      <strong>✍️ Verbs & Tenses Lab</strong><br /><br />
      <img src="docs/screenshots/verbs.png" alt="Verve Verbs & Tenses" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>📖 Vocabulary Garden</strong><br /><br />
      <img src="docs/screenshots/vocabulary.png" alt="Verve Vocabulary" />
    </td>
    <td width="50%" align="center">
      <strong>⚙️ Profile, Avatars & Verification</strong><br /><br />
      <img src="docs/screenshots/settings.png" alt="Verve Settings and Avatars" />
    </td>
  </tr>
</table>

---

## 🌍 Languages & Curriculum

Courses are organized **by country**, and every language tracks its own independent A1–C2 progress, vocabulary mastery, revision schedule, and placement floor.

| Language                | Code      | CEFR Tiers | Highlights                                                                          |
| ----------------------- | --------- | ---------- | ----------------------------------------------------------------------------------- |
| 🇩🇪 **German**   | `de-DE` | A1 – C2   | Handcrafted A1 course, V2/case grammar guides, 16 core verbs, A1–C2 skills         |
| 🇪🇸 **Spanish**  | `es-ES` | A1 – C2   | Enriched A1 authentic materials, *ser/estar* & subjunctive guides, A1–C2 skills  |
| 🇫🇷 **French**   | `fr-FR` | A1 – C2   | Enriched A1 authentic materials, partitives & *subjonctif* guides, A1–C2 skills  |
| 🇮🇹 **Italian**  | `it-IT` | A1 – C2   | Enriched A1 authentic materials, articulated prepositions & *congiuntivo*, A1–C2 |
| 🇬🇧 **English**  | `en-GB` | A1 – C2   | Enriched A1 authentic materials, British usage, inversion & hedging, A1–C2         |
| 🇷🇺 **Russian**  | `ru-RU` | A1 – C2   | Cyrillic support, aspect pairs, motion verbs & cases, A1–C2 skills                 |
| 🇸🇦 **Arabic**   | `ar-SA` | A1 – C2   | RTL script & bidi rendering, Idafa, derived verb measures & MSA, A1–C2 skills      |
| 🇯🇵 **Japanese** | `ja-JP` | A1 – C2   | Kana/kanji support, core particles, て-form & keigo guides, A1–C2 skills           |
| 🇹🇷 **Turkish**  | `tr-TR` | A1 – C2   | Vowel harmony, evidential `-mIş`, converbs & voice stacking, A1–C2 skills       |

Every course contains **20 lessons organized into 4 units** (including end-of-unit reviews). All A1 courses feature authentic real-world materials (menus, transit signs, dialogues), cultural/grammar notes, and bespoke exercises, while A2–C2 courses build on CEFR-aligned, language-specific banks.

---

## 🚀 Features

### 📚 Structured Courses & Interactive Lessons (`/courses`, `/learn/[courseId]/[lessonId]`)

- **9 language paths × 6 CEFR tiers (A1–C2)** with independent progress per language.
- Multi-format lesson exercises: **multiple-choice**, **typing**, **dictation**, **word-bank assembly**, **term matching**, and **speaking**.
- Fisher–Yates option shuffling on every attempt and retake while keeping grading intact.
- Neural voice playback for prompts and answer options, plus XP count-ups, success bursts, and confetti celebrations (with reduced-motion support).

### 📘 Grammar Guide (`/grammar`)

- Searchable, category-filterable **A1–C2 grammar reference** for all 9 languages.
- Core syntax patterns, concise rules, and compact reference tables (German cases, Japanese particles, Arabic verb measures, Turkish vowel harmony, Russian declensions, and more).
- Spoken examples with neural TTS audio, **"Watch out" common-mistake callouts**, and interactive inline **quick checks**.

### 🎧 Listening Lab (`/listening`)

- **54 CEFR-graded listening modules** (A1–C2 across all 9 languages) powered by `/api/tts` neural voices.
- **`1.0x` normal** and **`0.78x` slow** playback speeds, on-demand revealable transcripts with translations, comprehension questions, and interactive dictation drills with special-character helper chips.

### 📝 Writing Studio (`/writing`)

- **54 CEFR-graded writing labs** (A1–C2 across all 9 languages) with two practice modes:
  - **Composition Lab**: Real-world tasks scaled by level (postcards, emails, reviews, essays, policy briefs) featuring a live word-count meter, automated detection of required expressions (with diacritic/script normalization), self-checklists, and revealable model answers with TTS playback.
  - **Guided Drills**: Targeted sentence-construction exercises with instant grading and grammar notes.

### 🗣️ Interactive Conversations (`/conversations`)

- **231 authored scenarios** (at least 4 per CEFR level per language) that automatically match your active tier.
- Browser speech recognition where supported, neural voice playback for partner prompts and examples, and smart response normalization (case, punctuation, diacritics, German `ß`, Cyrillic `ё`).

### ✍️ Verbs & Tenses (`/verbs`)

- **144 core verbs** (16 per language) conjugated across **12–14 tenses** spanning A1–C2.
- Full reference tables with neural audio playback for every form, plus interactive multiple-choice and typing practice drills.

### 📖 Vocabulary & 🔁 Smart Revision (`/vocabulary`, `/revision`)

- Language-specific vocabulary gardens with search, category filters, pronunciation guides, and contextual examples.
- Spaced-repetition review queue with **Again / Hard / Good / Easy** ratings, automatic interval scheduling, and mastery classification.

### 🎯 Placement Tests (`/placement-test`)

- **6-band placement test for all 9 languages** (24 questions per language, 4 per CEFR tier).
- Passing a band requires at least 3 of 4 correct at that band and all preceding bands. Results save to your account, activate the placed tier (e.g., `spanish-b1`), and hide lower tiers.

### 📊 Dashboard, Progress, Achievements & Settings (`/dashboard`, `/progress`, `/achievements`, `/settings`)

- **Dashboard & Progress**: Real-time XP, streaks, weekly goals, average lesson scores, vocabulary mastery, and Recharts activity visualizations scoped per language.
- **Achievements**: Automatically unlocked milestones for lessons, vocabulary, streaks, revision sessions, and XP.
- **Personalization & Account Security**: 12 selectable cartoon avatars, display name, weekly lesson goal, learning focus, sound effects toggle, light/dark themes, 4 UI locales (`en`, `fr`, `ar` RTL, `es`), and email verification status with one-click resend.

---

## 🛠️ Tech Stack

| Layer                  | Technologies                                                                                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Frontend**     | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/), [Tailwind CSS 3](https://tailwindcss.com/)                    |
| **UI & Motion**  | [Framer Motion](https://www.framer.com/motion/), [Lucide React](https://lucide.dev/), [Recharts](https://recharts.org/)                                                                       |
| **Backend & DB** | Next.js Route Handlers, `src/proxy.ts` route protection, [MongoDB 7](https://www.mongodb.com/), HTTP-only session cookies, `scrypt` password hashing                                    |
| **Speech**       | [node-edge-tts](https://www.npmjs.com/package/node-edge-tts) neural voices via `/api/tts` (in-memory caching + retry + browser `speechSynthesis` fallback) & Web Speech API recognition |
| **Testing**      | Built-in Node.js test runner (`node --test`), ESLint 10, TypeScript strict checks                                                                                                        |

---

## ⚡ Getting Started

### Prerequisites

- **Node.js** `>= 20.19.0`
- A running **MongoDB** instance (local or MongoDB Atlas)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your MongoDB connection:

```bash
cp .env.example .env
```

| Variable           | Required   | Description                                                                 |
| ------------------ | ---------- | --------------------------------------------------------------------------- |
| `MONGODB_URI`    | Yes        | MongoDB connection string                                                   |
| `MONGODB_DB`     | No         | Database name (defaults to `verve`)                                       |
| `RESEND_API_KEY` | Production | Resend API key for email verification & password recovery                   |
| `EMAIL_FROM`     | Production | Sender address (e.g., `Verve <no-reply@yourdomain.com>`)                  |
| `APP_URL`        | Production | Canonical app URL for verification/reset links (defaults to request origin) |

> When `RESEND_API_KEY` is not set in local development, verification and password-reset links are logged to the server console and surfaced as local dev preview links in the UI.

### 3. Run the app & verification suite

```bash
```

---

## 🏗️ Architecture & API

Verve follows a feature-oriented App Router architecture:

- `src/app/(auth)/` — Authentication pages (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`).
- `src/app/(learning)/` — Protected learning workspace (`/dashboard`, `/courses`, `/learn/...`, `/grammar`, `/listening`, `/writing`, `/conversations`, `/verbs`, `/vocabulary`, `/revision`, `/placement-test`, `/progress`, `/achievements`, `/settings`).
- `src/proxy.ts` — Session-cookie route guard protecting all learning routes.
- `src/features/` — Self-contained domain modules (`learning`, `vocabulary`, `progress`, `gamification`, `settings`).
- `src/lib/i18n/messages/` — Synchronized JSON dictionaries (`en`, `fr`, `ar`, `es`) verified by automated key-parity tests.

### REST API Endpoints

The backend API is organized into three groups:

#### Authentication — `/api/auth`

| Endpoint                          | Method   | Description                                                            |
| --------------------------------- | -------- | ---------------------------------------------------------------------- |
| `/api/auth/register`            | `POST` | Create an account (rate-limited, sends email verification link)        |
| `/api/auth/login`               | `POST` | Sign in with email & password (rate-limited by IP and email)           |
| `/api/auth/logout`              | `POST` | End the current session and clear cookie                               |
| `/api/auth/me`                  | `GET`  | Return current authenticated user and email verification status        |
| `/api/auth/verify-email`        | `POST` | Consume a single-use token to verify the account email                 |
| `/api/auth/verify-email/resend` | `POST` | Resend a verification link for the signed-in user (rate-limited)       |
| `/api/auth/forgot-password`     | `POST` | Request a 1-hour password reset link (rate-limited, enumeration-safe)  |
| `/api/auth/reset-password`      | `POST` | Consume a reset token, update password hash, and revoke prior sessions |

#### User Data — `/api/user` *(authenticated)*

| Endpoint                     | Method              | Description                                                                |
| ---------------------------- | ------------------- | -------------------------------------------------------------------------- |
| `/api/user/progress`       | `GET` / `PUT`   | Retrieve or update lesson completions, XP, streaks, and activity           |
| `/api/user/vocabulary`     | `GET` / `PUT`   | Retrieve or update unlocked words and spaced-repetition review state       |
| `/api/user/preferences`    | `GET` / `PATCH` | Retrieve or update profile, avatar, weekly goal, locale, and active course |
| `/api/user/placement-test` | `GET` / `POST`  | Retrieve or submit placement results and update the CEFR floor             |
| `/api/user/achievements`   | `GET`             | Retrieve unlocked achievement milestones                                   |

#### Neural Speech — `/api/tts`

| Endpoint                             | Method  | Description                                                                                                           |
| ------------------------------------ | ------- | --------------------------------------------------------------------------------------------------------------------- |
| `/api/tts?lang=<code>&text=<text>` | `GET` | Stream neural speech audio (`audio/mpeg`) for all 9 languages with in-memory caching and automatic browser fallback |

---

## 🔐 Data & Security

- **Password Security**: `scrypt` key derivation with per-user random salts and constant-time comparison (`timingSafeEqual`), plus dummy verification on unknown emails to mitigate timing side channels.
- **Sessions**: Cryptographically random tokens stored as SHA-256 hashes in MongoDB (`sessions` collection with automatic TTL expiration) and set as `HttpOnly`, `SameSite=Lax` cookies (`Secure` in production).
- **Rate Limiting**: MongoDB-backed window buckets (`auth_rate_limits` TTL collection) protecting login, registration, email verification, and password recovery with `429 Too Many Requests` and `Retry-After` headers.
- **Single-Use Recovery & Verification Tokens**: Stored hashed in `auth_tokens` with TTL expiration; resetting a password immediately revokes all existing sessions for that account.
- **Database Indexes**: Unique and TTL indexes are created automatically on first connection in `src/lib/server/mongodb.ts`.

---

<div align="center">
  <br />
  <strong>Learn a little. Practice a little. Grow a lot. 🌱</strong>
  <br /><br />
  <strong>Verve</strong> — <em>Find your words. Find your voice.</em>
</div>
