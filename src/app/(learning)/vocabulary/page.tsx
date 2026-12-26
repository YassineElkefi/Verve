
"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  Volume2,
  Languages,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { germanA1Vocabulary } from "@/features/vocabulary/data/german-a1-vocabulary";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import { useGermanSpeech } from "@/features/learning/hooks/use-german-speech";

export default function VocabularyPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { speak, isSupported, isSpeaking } = useGermanSpeech();

  const categories = [
    { id: "all", label: "All words" },
    { id: "greetings", label: "Greetings" },
    { id: "introductions", label: "Introductions" },
    { id: "languages", label: "Languages" },
    { id: "nationality", label: "Nationality" },
    { id: "pronouns", label: "Pronouns" },
    { id: "numbers", label: "Numbers" },
    { id: "family", label: "Family" },
    { id: "food", label: "Food" },
    { id: "travel", label: "Travel" },
    { id: "daily-life", label: "Daily life" },
    { id: "alphabet", label: "Alphabet" },
  ];

  const {
    unlockedVocabulary,
    getMasteryStatus,
    masteryStats,
  } = useVocabularyReview();

  const unlockedIds = new Set(
    unlockedVocabulary.map((item) => item.id)
  );

  const filteredVocabulary = useMemo(() => {
    const query = search.trim().toLowerCase();

    return germanA1Vocabulary.filter((item) => {
      const matchesSearch =
        !query ||
        item.german.toLowerCase().includes(query) ||
        item.english.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "all" ||
        item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <BookOpen size={24} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Your vocabulary
          </h1>

          <p className="mt-2 text-muted-foreground">
            Explore the German words and expressions you've learned.
          </p>
        </div>

        {/* Vocabulary mastery statistics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">New</p>
            <p className="mt-2 text-2xl font-bold">
              {masteryStats.new}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Learning</p>
            <p className="mt-2 text-2xl font-bold">
              {masteryStats.learning}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-xs text-muted-foreground">Mastered</p>
            <p className="mt-2 text-2xl font-bold">
              {masteryStats.mastered}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-600 dark:text-emerald-400">
                <Languages size={20} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Available words
                </p>
                <p className="text-2xl font-bold">
                  {germanA1Vocabulary.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
                <BookOpen size={20} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  Categories
                </p>
                <p className="text-2xl font-bold">
                  {new Set(germanA1Vocabulary.map((item) => item.category)).size}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search German or English..."
            className="w-full rounded-xl border border-border bg-card py-3 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedCategory === category.id
                  ? "bg-emerald-600 text-white"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Vocabulary
            </h2>
            <span className="text-sm text-muted-foreground">
              {filteredVocabulary.length}{" "}
              {filteredVocabulary.length === 1 ? "word" : "words"}
            </span>
          </div>

          {filteredVocabulary.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredVocabulary.map((item) => {
                const isUnlocked = unlockedIds.has(item.id);

                const mastery = isUnlocked
                  ? getMasteryStatus(item.id)
                  : null;

                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-border bg-card p-5 transition hover:border-emerald-500/40"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold">
                          {item.german}
                        </h3>
                        <p className="mt-1 text-muted-foreground">
                          {item.english}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <button
                          type="button"
                          disabled={!isUnlocked || !isSupported}
                          onClick={() => speak(item.german)}
                          aria-label={
                            isUnlocked
                              ? `Listen to ${item.german}`
                              : `${item.german} is locked`
                          }
                          title={
                            !isUnlocked
                              ? "Unlock this word to hear its pronunciation"
                              : isSupported
                                ? "Listen in German"
                                : "German audio is not supported by this browser"
                          }
                          className="rounded-xl border border-border p-2 text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:text-muted-foreground disabled:opacity-50"
                        >
                          <Volume2
                            size={18}
                            className={isSpeaking && isUnlocked ? "animate-pulse" : ""}
                          />
                        </button>

                        <span
                          className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                            mastery === "mastered"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                              : mastery === "learning"
                                ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                                : mastery === "new"
                                  ? "bg-secondary text-muted-foreground"
                                  : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {mastery
                            ? mastery.charAt(0).toUpperCase() + mastery.slice(1)
                            : "Locked"}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-muted-foreground">
                      Pronunciation:{" "}
                      <span className="font-medium text-foreground">
                        {item.pronunciation}
                      </span>
                    </p>

                    <div className="mt-4 rounded-xl bg-muted/50 p-4">
                      <p className="font-medium">{item.example}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.exampleTranslation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border py-16 text-center">
              <BookOpen
                size={32}
                className="mx-auto text-muted-foreground"
              />
              <p className="mt-4 font-medium">No vocabulary found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try another search or category.
              </p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
