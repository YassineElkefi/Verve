# 🌱 Verve — Learn languages. Find your voice.

<p align="center">
  <strong>A free, playful, and personalized language-learning platform.</strong>
  <br />
  Learn at your own pace, build real-world vocabulary, practice conversations, and make progress every day.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-12B981?style=for-the-badge" alt="Status: Active" />
  <img src="https://img.shields.io/badge/Price-100%25%20Free-12B981?style=for-the-badge" alt="100% Free" />
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
</p>

---

## ✨ What is Verve?

**Verve** is a language-learning application built around one simple idea: learning a new language should be accessible, enjoyable, and genuinely useful.

Inspired by the playful experience of modern language-learning platforms, Verve combines structured courses, interactive lessons, vocabulary practice, revision, and conversational exercises into one learning experience.

No subscriptions. No energy systems. No artificial restrictions.

Just learn.

Whether you're starting from zero or looking to improve your existing skills, Verve helps you build a consistent learning habit and develop practical language abilities.

### 💚 Our philosophy

- **Free for everyone:** No premium subscriptions or paywalled learning features.
- **Learn at your own pace:** No pressure, energy limits, or artificial deadlines.
- **Learn by doing:** Interactive lessons, practical exercises, and conversations.
- **Track real progress:** Meaningful statistics based on actual learning activity.
- **Build lasting knowledge:** Vocabulary revision and spaced repetition help reinforce what you've learned.

---

## 🌍 Languages

Verve offers **36 playable courses** — six countries × six CEFR tiers (A1–C2):

| Country | Language | Available content |
|---|---|---|
| 🇩🇪 Germany | German | A1 – C2 (complete) |
| 🇪🇸 Spain | Spanish | A1 – C2 (complete) |
| 🇫🇷 France | French | A1 – C2 (complete) |
| 🇮🇹 Italy | Italian | A1 – C2 (complete) |
| 🇬🇧 United Kingdom | English | A1 – C2 (complete) |
| 🇷🇺 Russia | Russian | A1 – C2 (complete) |

Every course includes **20 lessons organized into 4 units**, with CEFR-aligned vocabulary, grammar checks, reading and listening comprehension, and speaking tasks. German A1 is handcrafted; the remaining courses are built from structured, language-specific content banks.

Courses are selected **by country**, and each country keeps its own independent A1–C2 progress, vocabulary, and placement.

---

## 🚀 Features

Verve is more than a collection of vocabulary flashcards. It's a complete learning environment.

### 📊 Personalized Dashboard

Your learning journey starts with a dashboard that gives you a clear picture of your progress.

- Personalized welcome and learning overview.
- Total XP and completed lessons.
- Current learning streak.
- Weekly learning activity.
- Course progress and completion.
- Weekly lesson goals.

Everything reflects your actual learning activity rather than hardcoded demonstration statistics.

### 📚 Structured Learning

Learn through carefully organized courses and interactive lessons.

- Six country-based language paths, each with all six CEFR tiers (A1–C2).
- Country and tier selectors, with independent progress for every language.
- Structured courses with units and lessons.
- Interactive, multi-stage lesson experiences.
- Vocabulary introduction and comprehension.
- Practice exercises and knowledge checks.
- Every answer option is spoken aloud when selected, in the right language voice.
- Answer options are shuffled with a Fisher–Yates shuffle on every test and lesson attempt (and again on retake/restart) while keeping grading intact.
- Animated success bursts, confetti, trophy badges, and XP count-ups on completion.
- Automatic lesson completion tracking.
- XP rewards based on performance.

### 🗣️ Conversations

Practice using your target language in conversational contexts.

- Dedicated scenarios for **all six languages at every CEFR level (A1–C2)**.
- Conversations follow your active tier, so B1 learners practise B1 dialogue instead of A1.
- Practical everyday expressions up to formal debates and ethical discussions.
- Interactive speaking exercises with browser speech recognition where supported.
- Natural neural voice playback for partner prompts, examples, and your own replies.
- Animated feedback and completion celebrations.

The goal is to move beyond memorizing words and start using them naturally.

### 📖 Vocabulary

Build your vocabulary one word at a time.

- Language-specific vocabulary collections.
- Search and category filtering.
- Translations and pronunciation guides.
- Contextual example sentences.
- Vocabulary unlocking and mastery tracking.
- Integration with the revision system.

Vocabulary progress is tracked independently for each language.

### 🔁 Smart Revision

Remembering what you learn is just as important as learning something new.

Verve includes a vocabulary revision system based on spaced repetition.

- Personalized revision queues.
- Review scheduling based on previous answers.
- Again, Hard, Good and Easy-style review ratings.
- Automatic review scheduling.
- Vocabulary mastery classification.
- Persistent review progress.
- Daily revision activity tracking.

The system prioritizes words that need reinforcement, helping you retain vocabulary over time.

### 🎯 Placement Tests

Not everyone starts at the same level.

Verve includes a **6-band placement test for every language** (24 questions per language, 4 per CEFR band).

The assessment covers:

- Grammar.
- Vocabulary.
- Reading comprehension.
- Everyday language usage.

Passing a band requires at least 3 of 4 correct at that band and every preceding band. Answer choices are shuffled for each attempt. Your result is saved to your account, sets your active course to the recommended CEFR tier (for example, `spanish-b1`), and hides all tiers below your placed level. You can retake the test at any time to update your placement.

### 📈 Progress & Statistics

See how far you've come.

Verve tracks meaningful learning activity across your languages.

- Total XP earned.
- Completed lessons.
- Current and historical learning streaks.
- Average lesson scores.
- Vocabulary unlocked.
- Vocabulary mastered.
- Vocabulary currently being learned.
- Revision activity.
- Weekly learning activity.
- Language-specific course progress.

Progress is separated by language, so learning French doesn't overwrite your German achievements.

### 🏆 Achievements

Celebrate your milestones along the way.

Achievements unlock automatically based on learning activity, including:

- Completing lessons.
- Unlocking vocabulary.
- Mastering vocabulary.
- Maintaining learning streaks.
- Completing revision sessions.
- Accumulating XP.

Keep learning, collect achievements, and watch your progress grow!

### ⚙️ Personalization & Settings

Make Verve feel like your own learning space.

Available preferences include:

- Display name.
- Weekly lesson goal.
- Learning focus.
- Light and dark themes.
- **Interface language:** English, French, Arabic, or Spanish.

The interface language can be switched from the header, authentication form, or settings page using JSON message dictionaries (`src/lib/i18n/messages/`). Choosing Arabic switches the layout to right-to-left (RTL). The saved locale syncs to your account preferences when signed in, or to local storage for guests — and never changes the target language of your courses. Appearance theme selection remains browser-specific.

---

## 🧠 How Verve Tracks Your Progress

Verve is designed around real learning activity.

Completing a lesson, unlocking a word, revising vocabulary, or maintaining a streak contributes to your learning statistics.

The application maintains separate progress for each language, allowing you to study multiple languages without mixing their learning histories.

Your learning data includes:

| Category | Tracked information |
|---|---|
| Lessons | Completion status, scores and XP |
| Vocabulary | Unlocked words, review status and mastery |
| Revision | Review history and scheduling |
| Activity | Daily learning activity and streaks |
| Courses | Language-specific progress and completion |
| Achievements | Automatically unlocked milestones |
| Preferences | Learning goals and personal settings |

Your progress and preferences are persisted through the backend using MongoDB.

---

## 🎨 The Experience

Verve aims to make learning feel rewarding rather than overwhelming.

- A clean, modern interface.
- Playful gamification and rewarding interactions (success bursts, confetti, trophy badges), with reduced-motion support.
- Light and dark themes.
- Responsive layouts with right-to-left (RTL) support for Arabic.
- Localized interface chrome in English, French, Arabic, and Spanish.
- Consistent language-specific learning experiences.
- A friendly visual identity built around Verve's signature green.

<p align="center">
  <strong>Learn a little. Practice a little. Grow a lot. 🌱</strong>
</p>

---

## 🛠️ Tech Stack

Verve is built using modern web technologies with a focus on maintainability, scalability, and a smooth user experience.

### Frontend

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework and App Router |
| [React 19](https://react.dev/) | User interface |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS 3](https://tailwindcss.com/) | Styling |
| [Framer Motion](https://www.framer.com/motion/) | Animations and interactions |
| [Lucide React](https://lucide.dev/) | Icons |
| [Recharts](https://recharts.org/) | Progress visualization |

### Backend & Data

| Technology | Purpose |
|---|---|
| Next.js Route Handlers | REST API endpoints |
| [MongoDB](https://www.mongodb.com/) | Persistent data storage |
| [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/current/) | Database connectivity |
| [node-edge-tts](https://www.npmjs.com/package/node-edge-tts) | Free neural text-to-speech voices |
| HTTP-only session cookies | Authenticated user sessions |

### Speech & Browser Capabilities

- **Neural text-to-speech** via [node-edge-tts](https://www.npmjs.com/package/node-edge-tts) and Microsoft Edge's free online neural voices (no API key), served through `/api/tts` with curated voices for German, Spanish, French, Italian, English (`en-GB`/`en-US`), and Russian, plus in-memory audio caching and automatic retry.
- Automatic browser `speechSynthesis` fallback if the neural service is unavailable.
- Browser speech recognition where supported.
- Local appearance preferences.

---

## 🏗️ Architecture

Verve follows a feature-oriented architecture to keep the codebase organized and make future development easier.

Learning features are separated into dedicated areas, allowing courses, vocabulary, revision, progress, and other functionality to evolve independently. Interface translations live in `src/lib/i18n/messages/` and are exposed through `LocaleProvider` (`src/providers/locale-provider.tsx`), so lesson, vocabulary, and conversation content always stays in the target language.

The application uses Next.js App Router for both its frontend and backend API.

MongoDB provides persistent, account-scoped storage for user data.

### Backend structure

The REST API is organized into two main groups:

**Authentication — `/api/auth`**

| Endpoint | Method | Description |
|---|---|---|
| `/api/auth/register` | POST | Create an account |
| `/api/auth/login` | POST | Authenticate a user |
| `/api/auth/logout` | POST | End the current session |

**User data — `/api/user`**

| Endpoint | Method | Description |
|---|---|---|
| `/api/user/progress` | GET / PUT | Retrieve or update learning progress |
| `/api/user/vocabulary` | GET / PUT | Retrieve or update vocabulary data |
| `/api/user/preferences` | GET / PATCH | Retrieve or update user preferences |
| `/api/user/placement-test` | GET / POST | Retrieve or submit placement results and update the active tier |
| `/api/user/achievements` | GET | Retrieve unlocked achievements |

All `/api/user` endpoints require an authenticated session cookie.

**Speech — `/api/tts`**

| Endpoint | Method | Description |
|---|---|---|
| `/api/tts?lang=<code>&text=<text>` | GET | Stream neural speech audio (`audio/mpeg`) for supported course languages; public, with a browser speech-synthesis fallback on failure |

---

## ⚡ Getting Started

Want to run Verve locally? Let's get started!

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) 20.19 or newer.
- npm, yarn, pnpm, or bun.
- A running MongoDB deployment.

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd verve
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create your local environment file:

```bash
cp .env.example .env.local
```

Configure your MongoDB connection:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/
MONGODB_DB=verve
```

`MONGODB_DB` is optional and defaults to `verve`.

**Important:** Never expose your MongoDB connection string through a `NEXT_PUBLIC_` environment variable. Keep database credentials server-side.

### 4. Start the development server

```bash
npm run dev
```

### 5. Open Verve

Visit:

[http://localhost:3000](http://localhost:3000)

Create your account at `/register` and start learning!

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run linting |
| `npm test` | Run unit tests |

---

## 🔐 Data & Security

Verve uses MongoDB to persist account-specific information.

A few important implementation details:

- Database connections are reused between requests.
- Required unique and TTL indexes are created when the database is first used.
- Authenticated user endpoints require the session cookie.
- MongoDB credentials remain server-side.
- Learning progress and preferences are associated with individual accounts.

**Existing browser-stored progress is not automatically imported into newly created accounts.** Signing in starts a new account-scoped learning data set.

### Before a public production launch

Additional production hardening is recommended:

- Sign-in and registration rate limiting.
- Email verification.
- Account recovery.
- Deployment-specific security configuration.

---

## 🗺️ What's Next?

Verve is an evolving project, and there's plenty more to explore.

Areas of continued development include:

- Improving lesson content and curriculum quality.
- Expanding country and language coverage.
- Making speaking exercises more interactive.
- Improving conversational practice.
- Enhancing vocabulary retention and revision.
- Refining learning analytics and personalization.

The long-term vision is to make Verve a comprehensive, accessible language-learning platform for everyone.

---

## 🤝 Contributing

Contributions, suggestions, and ideas are welcome!

Whether it's improving an existing lesson, adding vocabulary, expanding a course, fixing a bug, or suggesting a new feature, every contribution helps make Verve better.

If you'd like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your implementation.
5. Open a pull request describing your changes.

---

## 💚 A Little Reminder

Learning a language isn't about being perfect.

It's about understanding your first sentence, remembering a new word, having your first conversation, and getting a little better every day.

Verve is here to make that journey enjoyable.

<p align="center">
  <br />
  <strong>🌱 Verve</strong>
  <br />
  <em>Find your words. Find your voice.</em>
  <br /><br />
  Made with 💚 and a passion for learning.
</p>