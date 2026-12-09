import { useState } from "react";
import { QUIZ } from "../data/course";
import type { AnswerId } from "../data/course";
import { PageHeading } from "../components/PageHeading";
import { Pill } from "../components/Pill";
import { Button } from "../components/Button";
import { RadioField } from "../components/RadioField";
import type { RadioState } from "../components/RadioField";

interface QuizProps {
  onFinish: (answer: AnswerId) => void;
}

/** F3 — knowledge check. Covers the Figma "Radio Field" states: default, selected, correct, incorrect. */
export function Quiz({ onFinish }: QuizProps) {
  const [selected, setSelected] = useState<AnswerId | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = selected === QUIZ.correct;
  const feedback = !checked || !selected ? null : isCorrect ? QUIZ.feedback.correct : QUIZ.feedback[selected as "A" | "C"];

  const stateFor = (id: AnswerId): RadioState => {
    if (id !== selected) return "default";
    if (!checked) return "selected";
    return isCorrect ? "correct" : "incorrect";
  };

  return (
    <>
      <PageHeading title="Test your understanding" subtitle="Read the question and choose one answer." />

      <section className="card quiz-card">
        <div className="pill-row">
          <Pill tone="brand">MODULE 04</Pill>
          <Pill>1 question · Multiple choice</Pill>
        </div>

        <h2 className="quiz-card__title">Knowledge Check</h2>
        <p className="quiz-card__question" id="quiz-question">
          {QUIZ.question}
        </p>

        <div className="quiz-card__answers">
          <div className="radio-group" role="radiogroup" aria-labelledby="quiz-question">
            {QUIZ.options.map((option) => (
              <RadioField
                key={option.id}
                label={`${option.id}  ·  ${option.text}`}
                state={stateFor(option.id)}
                disabled={checked}
                onSelect={() => setSelected(option.id)}
              />
            ))}
          </div>

          {feedback ? (
            <>
              <div className={`feedback feedback--${isCorrect ? "success" : "danger"}`} role="status">
                <span className="feedback__icon" aria-hidden="true">
                  {isCorrect ? "✓" : "✕"}
                </span>
                <div>
                  <p className="feedback__title">{feedback.title}</p>
                  <p className="feedback__text">{feedback.text}</p>
                </div>
              </div>
              <div className="actions">
                <Button onClick={() => selected && onFinish(selected)}>Continue</Button>
              </div>
            </>
          ) : (
            <div className="quiz-card__footer">
              <p className="quiz-card__hint">Select an answer to enable “Check Answer”.</p>
              <Button disabled={!selected} onClick={() => setChecked(true)}>
                Check Answer
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
