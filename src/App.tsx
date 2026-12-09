import { useEffect, useRef, useState } from "react";
import { AppShell } from "./components/AppShell";
import { INITIAL_COMPLETED, SQL_TOPIC_ID, TOPICS } from "./data/course";
import type { AnswerId, WrongAnswerId } from "./data/course";
import { Dashboard } from "./screens/Dashboard";
import { Lesson } from "./screens/Lesson";
import { Quiz } from "./screens/Quiz";
import { QuizCorrect } from "./screens/QuizCorrect";
import { QuizIncorrect } from "./screens/QuizIncorrect";
import { NextSteps } from "./screens/NextSteps";
import { Practice } from "./screens/Practice";
import { LessonComplete } from "./screens/LessonComplete";

/** One entry per Figma frame (F1–F9). */
type Screen =
  | { name: "dashboard" } // F1
  | { name: "lesson" } // F2
  | { name: "quiz"; attempt: number } // F3
  | { name: "quiz-correct" } // F4
  | { name: "quiz-incorrect"; choice: WrongAnswerId } // F5 (A) / F8 (C)
  | { name: "next-steps" } // F6
  | { name: "practice"; attempt: number } // F9
  | { name: "complete" }; // F7

export function App() {
  const [screen, setScreen] = useState<Screen>({ name: "dashboard" });
  const [completed, setCompleted] = useState<number[]>(INITIAL_COMPLETED);
  const [loggedIn, setLoggedIn] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const percent = Math.round((completed.length / TOPICS.length) * 100);
  const inTopic = screen.name !== "dashboard";

  const go = (next: Screen) => setScreen(next);
  const completeTopic = () => setCompleted((c) => (c.includes(SQL_TOPIC_ID) ? c : [...c, SQL_TOPIC_ID]));

  // Move focus to the new screen's heading and reset scroll, so screen readers announce the change.
  useEffect(() => {
    window.scrollTo(0, 0);
    mainRef.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [screen]);

  const onFinishQuiz = (answer: AnswerId) =>
    answer === "B" ? go({ name: "quiz-correct" }) : go({ name: "quiz-incorrect", choice: answer });

  return (
    <AppShell
      activeTopicId={inTopic ? SQL_TOPIC_ID : null}
      percent={percent}
      loggedIn={loggedIn}
      mainRef={mainRef}
      onHome={() => go({ name: "dashboard" })}
      onSelectTopic={() => go({ name: "lesson" })}
      onToggleAuth={() => setLoggedIn((v) => !v)}
    >
      {screen.name === "dashboard" && <Dashboard completed={completed} onOpenTopic={() => go({ name: "lesson" })} />}

      {screen.name === "lesson" && <Lesson onContinue={() => go({ name: "quiz", attempt: 0 })} />}

      {screen.name === "quiz" && <Quiz key={screen.attempt} onFinish={onFinishQuiz} />}

      {screen.name === "quiz-correct" && (
        <QuizCorrect
          onStartPractice={() => {
            completeTopic(); // quiz passed → progress 8% → 17%
            go({ name: "practice", attempt: 0 });
          }}
        />
      )}

      {screen.name === "quiz-incorrect" && (
        <QuizIncorrect key={screen.choice} choice={screen.choice} onContinue={() => go({ name: "next-steps" })} />
      )}

      {screen.name === "next-steps" && (
        <NextSteps
          onRetry={() => go({ name: "quiz", attempt: Date.now() })}
          onBackToLesson={() => go({ name: "lesson" })}
        />
      )}

      {screen.name === "practice" && (
        <Practice
          key={screen.attempt}
          onBackToLesson={() => go({ name: "lesson" })}
          onComplete={() => go({ name: "complete" })}
        />
      )}

      {screen.name === "complete" && (
        <LessonComplete
          completedCount={completed.length}
          percent={percent}
          onBackToLessons={() => go({ name: "dashboard" })}
        />
      )}
    </AppShell>
  );
}
