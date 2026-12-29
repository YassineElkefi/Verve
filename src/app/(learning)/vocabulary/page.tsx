
"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Brain,
  BookOpen,
  Languages,
  Search,
  Sparkles,
  Sprout,
  Trophy,
  Volume2,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";

const masteryLabels = {
  new: "vocabulary.new",
  learning: "vocabulary.learning",
  mastered: "vocabulary.mastered",
} as const;

function VocabularyContent({
  activeCourse,
}: {
  activeCourse: ReturnType<typeof useActiveCourse>;
}) {
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const course = activeCourse.course;
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const shouldReduceMotion = useReducedMotion();
  const { speak, isSupported, isSpeaking } = useLanguageSpeech(
    course.languageCode,
  );

  const {
    courseVocabulary,
    unlockedVocabulary,
    getMasteryStatus,
    masteryStats,
    isLoading,
  } = useVocabularyReview(activeCourse.activeCourseId);

  const categories = useMemo(
    () => [
      { id: "all", label: t("vocabulary.allWords") },
      ...Array.from(new Set(courseVocabulary.map((item) => item.category)))
        .sort()
        .map((category) => ({
          id: category,
          label: category
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" "),
        })),
    ],
    [courseVocabulary, t],
  );

  const unlockedIds = useMemo(
    () => new Set(unlockedVocabulary.map((item) => item.id)),
    [unlockedVocabulary]
  );

  const filteredVocabulary = useMemo(() => {
    const query = search.trim().toLowerCase();

    return courseVocabulary.filter((item) => {
      const matchesSearch =
        !query ||
        item.term.toLocaleLowerCase(course.languageCode).includes(query) ||
        item.translation.toLocaleLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "all" ||
        item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [course.languageCode, courseVocabulary, search, selectedCategory]);

  const unlockedProgress = courseVocabulary.length
    ? Math.round(
        (unlockedVocabulary.length / courseVocabulary.length) * 100
      )
    : 0;
  const categoryCount = new Set(
    courseVocabulary.map((item) => item.category)
  ).size;

  if (!activeCourse.hasLoaded) {
    return (
      <AppShell>
        <div className="mx-auto max-w-6xl space-y-6">
          <ActiveCourseSwitcher
            activeCourseId={activeCourse.activeCourseId}
            isLoading={activeCourse.isLoading}
            hasLoaded={activeCourse.hasLoaded}
            isSaving={activeCourse.isSaving}
            error={activeCourse.error}
            onChange={(courseId) => void activeCourse.selectCourse(courseId)}
          />
          <div className="verve-card p-8 text-center text-sm text-muted" role="status">
            {activeCourse.isLoading
              ? t("vocabulary.loadingSelected")
              : t("vocabulary.loadErrorHint")}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-8">
        <ActiveCourseSwitcher
          activeCourseId={activeCourse.activeCourseId}
          isLoading={activeCourse.isLoading}
          hasLoaded={activeCourse.hasLoaded}
          isSaving={activeCourse.isSaving}
          error={activeCourse.error}
          onChange={(courseId) => void activeCourse.selectCourse(courseId)}
        />

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
          className="relative isolate overflow-hidden rounded-[2rem] bg-[#173F32] p-6 text-white shadow-lg shadow-emerald-950/10 sm:p-9"
        >
          <div className="pointer-events-none absolute -end-16 -top-20 -z-10 h-64 w-64 rounded-full border-[35px] border-white/[0.05]" />
          <div className="pointer-events-none absolute -bottom-40 end-1/3 -z-10 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
          <motion.div
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute end-8 top-8 hidden text-amber-300/80 sm:block"
          >
            <Sparkles size={28} />
          </motion.div>

          <div className="relative grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-emerald-100">
                <Sparkles size={14} />
                {t("vocabulary.tag")}
              </div>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {t("vocabulary.heroTitle", { language: course.language })}
              </h1>
              <p className="mt-3 max-w-lg text-sm leading-6 text-emerald-100/80 sm:text-base">
                {t("vocabulary.heroBody", { language: course.language })}
              </p>
            </div>

            <div className="w-full rounded-2xl border border-white/10 bg-white/[0.08] p-4 sm:w-64">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-50">
                  <Sprout size={18} className="text-emerald-300" />
                  {t("vocabulary.wordsUnlocked")}
                </div>
                <span className="text-sm font-bold text-amber-200">
                  {isLoading ? "—" : `${unlockedProgress}%`}
                </span>
              </div>
              <div
                className="mt-4 h-3 overflow-hidden rounded-full bg-white/15"
                role="progressbar"
                aria-label={t("vocabulary.vocabularyUnlocked")}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={isLoading ? 0 : unlockedProgress}
              >
                <motion.div
                  initial={shouldReduceMotion ? false : { width: 0 }}
                  animate={{ width: `${isLoading ? 0 : unlockedProgress}%` }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.8,
                    delay: 0.2,
                  }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-lime-200"
                />
              </div>
              <p className="mt-3 text-xs text-emerald-100/75">
                {isLoading
                  ? t("vocabulary.gathering")
                  : t("vocabulary.wordsInCollection", {
                      unlocked: unlockedVocabulary.length,
                      total: courseVocabulary.length,
                    })}
              </p>
            </div>
          </div>
        </motion.section>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              label: t("vocabulary.new"),
              count: masteryStats.new,
              detail: t("vocabulary.readyToPractise"),
              icon: Sparkles,
              color:
                "bg-amber-100 text-amber-700 dark:bg-amber-300/15 dark:text-amber-300",
              hover: "hover:border-amber-400/60",
            },
            {
              label: t("vocabulary.learning"),
              count: masteryStats.learning,
              detail: t("vocabulary.gettingStronger"),
              icon: Brain,
              color:
                "bg-sky-100 text-sky-700 dark:bg-sky-300/15 dark:text-sky-300",
              hover: "hover:border-sky-400/60",
            },
            {
              label: t("vocabulary.mastered"),
              count: masteryStats.mastered,
              detail: t("vocabulary.lookAtYouGo"),
              icon: Trophy,
              color:
                "bg-emerald-100 text-emerald-700 dark:bg-emerald-300/15 dark:text-emerald-300",
              hover: "hover:border-emerald-400/60",
            },
          ].map(({ label, count, detail, icon: Icon, color, hover }, index) => (
            <motion.div
              key={label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              className={`rounded-2xl border border-border bg-surface p-4 transition-colors ${hover}`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="mt-1 text-xs text-muted">{detail}</p>
                </div>
                <div className={`rounded-xl p-3 ${color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <p className="mt-4 text-3xl font-extrabold tracking-tight">
                {isLoading ? "—" : count}
              </p>
            </motion.div>
          ))}
        </div>

        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                {t("vocabulary.findNextWord")}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {t("vocabulary.searchHint")}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-muted">
              <Languages size={15} />
              {t("vocabulary.topics", { count: categoryCount })}
            </span>
          </div>

          <div className="relative">
            <Search
              size={18}
              className="absolute start-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("vocabulary.searchWords", {
                language: course.language,
              })}
              aria-label={t("vocabulary.searchAria", {
                language: course.language,
              })}
              className="w-full rounded-2xl border border-border bg-surface py-3.5 ps-11 pe-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((category) => {
              const isSelected = selectedCategory === category.id;

              return (
                <motion.button
                  key={category.id}
                  type="button"
                  onClick={() => {
                    play("tap");
                    setSelectedCategory(category.id);
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  aria-pressed={isSelected}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "border border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {category.label}
                </motion.button>
              );
            })}
          </div>
        </section>

        <div>
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold tracking-tight">
                {t("vocabulary.yourCollection")}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {t("vocabulary.keepShowingUp")}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-surface-elevated px-3 py-1.5 text-sm font-semibold text-muted">
              {t("vocabulary.wordCount", { count: filteredVocabulary.length })}
            </span>
          </div>

          {filteredVocabulary.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredVocabulary.map((item, index) => {
                const isUnlocked = unlockedIds.has(item.id);

                const mastery = isUnlocked
                  ? getMasteryStatus(item.id)
                  : null;

                return (
                  <motion.article
                    key={item.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.3,
                      delay: shouldReduceMotion
                        ? 0
                        : Math.min(index * 0.025, 0.2),
                    }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    className="rounded-2xl border border-border bg-surface p-5 shadow-sm transition-colors hover:border-primary/40 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">
                          {item.term}
                        </h3>
                        <p className="mt-1 text-muted">
                          {item.translation}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <motion.button
                          type="button"
                          disabled={!isUnlocked || !isSupported}
                          onClick={() => speak(item.term)}
                          whileHover={
                            shouldReduceMotion ? undefined : { scale: 1.08 }
                          }
                          whileTap={
                            shouldReduceMotion ? undefined : { scale: 0.92 }
                          }
                          aria-label={
                            isUnlocked
                              ? t("vocabulary.listenTo", { term: item.term })
                              : t("vocabulary.termLocked", { term: item.term })
                          }
                          title={
                            !isUnlocked
                              ? t("vocabulary.unlockToHear")
                              : isSupported
                                ? t("vocabulary.listenIn", {
                                    language: course.language,
                                  })
                                : t("lesson.audioUnsupported", {
                                    language: course.language,
                                  })
                          }
                          className="rounded-xl border border-border p-2 text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:text-muted disabled:opacity-50"
                        >
                          <Volume2
                            size={18}
                            className={
                              isSpeaking && isUnlocked ? "animate-pulse" : ""
                            }
                          />
                        </motion.button>

                        <span
                          className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                            mastery === "mastered"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : mastery === "learning"
                                ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                                : mastery === "new"
                                  ? "bg-surface-elevated text-muted"
                                  : "bg-surface-elevated text-muted"
                          }`}
                        >
                          {mastery
                            ? t(masteryLabels[mastery])
                            : t("vocabulary.locked")}
                        </span>
                      </div>
                    </div>

                    {item.pronunciation && (
                      <p className="mt-4 text-sm text-muted">
                        {t("vocabulary.pronunciation", {
                          pronunciation: item.pronunciation,
                        })}
                      </p>
                    )}

                    <div className="mt-4 rounded-xl bg-muted/50 p-4">
                      <p className="font-medium">{item.example}</p>
                      <p className="mt-1 text-sm text-muted">
                        {item.exampleTranslation}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-surface px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-300/15 dark:text-amber-300">
                {search || selectedCategory !== "all" ? (
                  <Search size={28} />
                ) : (
                  <BookOpen size={28} />
                )}
              </div>
              <p className="mt-5 text-lg font-bold">
                {search || selectedCategory !== "all"
                  ? t("vocabulary.noMatches")
                  : t("vocabulary.firstWordsWaiting")}
              </p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
                {search || selectedCategory !== "all"
                  ? t("vocabulary.noMatchesHint")
                  : t("vocabulary.finishLessonHint", {
                      language: course.language,
                    })}
              </p>
              {(search || selectedCategory !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("all");
                  }}
                  className="mt-5 min-h-11 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:bg-background"
                >
                  {t("vocabulary.clearFilters")}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

export default function VocabularyPage() {
  const activeCourse = useActiveCourse();
  return (
    <VocabularyContent
      key={activeCourse.activeCourseId}
      activeCourse={activeCourse}
    />
  );
}
