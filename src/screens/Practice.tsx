import { useState } from "react";
import { PRACTICE, PRACTICE_STEPS } from "../data/course";
import { Button } from "../components/Button";
import { SelectField } from "../components/SelectField";

type Status = "idle" | "wrong" | "explained" | "correct";

interface PracticeProps {
  onBackToLesson: () => void;
  onComplete: () => void;
}

/** F9 — "repair the SQL query" practice. Bottom panel = Figma "Bottom Frame" Variant1–4. */
export function Practice({ onBackToLesson, onComplete }: PracticeProps) {
  const [values, setValues] = useState<Record<string, string | undefined>>({});
  const [status, setStatus] = useState<Status>("idle");

  const allChosen = PRACTICE_STEPS.every((s) => values[s.id]);
  const allCorrect = PRACTICE_STEPS.every((s) => values[s.id] === s.correct);

  const change = (stepId: string, optionId: string) => {
    setValues((v) => ({ ...v, [stepId]: optionId }));
    if (status !== "correct") setStatus("idle"); // editing after a wrong attempt clears the error
  };

  const reset = () => {
    setValues({});
    setStatus("idle");
  };

  const locked = status === "correct";

  return (
    <>
      <header>
        <h1 className="page-title page-title--practice" tabIndex={-1}>
          Practice: repair the SQL query
        </h1>
        <p className="page-sub page-sub--practice">Select code for each step to replace unsafe string concatenation.</p>
      </header>

      <section className="practice" aria-labelledby="practice-title">
        <p className="practice__eyebrow">{`MODULE 04  ·  SQL INJECTION`}</p>
        <h2 className="practice__title" id="practice-title">
          Build a safe SQL statement
        </h2>
        <p className="practice__lead">The query below uses concatenation. Replace it with four safe code fragments.</p>

        <div className="practice__fields">
          {PRACTICE_STEPS.map((step) => (
            <SelectField
              key={step.id}
              label={step.label}
              placeholder={step.placeholder}
              options={step.options}
              value={values[step.id]}
              disabled={locked}
              onChange={(id) => change(step.id, id)}
            />
          ))}
        </div>

        <div className="practice__footer" aria-live="polite">
          {status === "idle" && (
            <div className="hint">
              <p className="hint__title">HINT BLOCK</p>
              <p className="hint__text">{PRACTICE.hint}</p>
            </div>
          )}

          {(status === "wrong" || status === "explained") && (
            <div className="notification notification--danger" role="alert">
              <strong>{PRACTICE.error.title}</strong>
              <span>{PRACTICE.error.text}</span>
            </div>
          )}

          {status === "explained" && (
            <div className="explanation">
              <p className="explanation__title">Explanation</p>
              <p className="explanation__text">
                The query uses parameterized SQL with placeholders (<code>?</code>) instead of inserting user input
                directly into the SQL statement. The actual values are passed separately, so the database treats them
                as data rather than executable SQL code. This prevents attackers from changing the query&rsquo;s
                structure through malicious input and significantly reduces the risk of SQL Injection.
              </p>
            </div>
          )}

          {status === "correct" && (
            <div className="notification notification--positive" role="status">
              <strong>{PRACTICE.success.title}</strong>
              <span>{PRACTICE.success.text}</span>
            </div>
          )}

          <div className="practice__actions">
            {status === "idle" && (
              <Button
                disabled={!allChosen}
                onClick={() => setStatus(allCorrect ? "correct" : "wrong")}
              >
                Check Solution
              </Button>
            )}
            {status === "wrong" && (
              <>
                <Button onClick={reset}>Try Again</Button>
                <Button variant="neutral" onClick={() => setStatus("explained")}>
                  View Explanation
                </Button>
                <Button variant="subdued" onClick={onBackToLesson}>
                  Back to Lesson
                </Button>
              </>
            )}
            {status === "explained" && (
              <>
                <Button onClick={reset}>Try Again</Button>
                <Button variant="subdued" onClick={onBackToLesson}>
                  Back to Lesson
                </Button>
              </>
            )}
            {status === "correct" && <Button onClick={onComplete}>Continue</Button>}
          </div>
        </div>
      </section>
    </>
  );
}
