import { useState } from "react";
import { INCORRECT_REVIEW } from "../data/course";
import type { WrongAnswerId } from "../data/course";
import { PageHeading } from "../components/PageHeading";
import { Button } from "../components/Button";

interface QuizIncorrectProps {
  choice: WrongAnswerId;
  onContinue: () => void;
}

/** F5 / F8 — incorrect answer review ("Incorrect A" and "Incorrect C" component sets, Variant1 → Variant2). */
export function QuizIncorrect({ choice, onContinue }: QuizIncorrectProps) {
  const review = INCORRECT_REVIEW[choice];
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <PageHeading title="Understand the mistake" subtitle={review.subtitle} />

      <div className="stack-16">
        <section className="card card--danger verdict verdict--danger">
          <div className="verdict__badge" aria-hidden="true">
            ✕
          </div>
          <div>
            <h2 className="verdict__title">Incorrect Answer</h2>
            <p className="verdict__text">{review.summary}</p>
          </div>
        </section>

        <section className="card explain-card">
          <h2 className="explain-card__title">Correct answer: B — Parameterized Query</h2>
          <div className="code-block">
            {review.snippet.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <h3 className="explain-card__subtitle">{review.whyTitle}</h3>
          <p className="explain-card__body">{review.body}</p>
          <div className="callout callout--danger">
            <span className="callout__icon" aria-hidden="true">
              ✓
            </span>
            <div>
              <p className="callout__title">{review.calloutTitle}</p>
              <p className="callout__text">{review.calloutText}</p>
            </div>
          </div>
        </section>

        {expanded && (
          <section className="expanded" aria-label="Additional explanation">
            <h2 className="expanded__title">{review.expandedTitle}</h2>
            {review.expanded.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        )}
      </div>

      <div className="actions">
        {!expanded && (
          <Button variant="neutral" onClick={() => setExpanded(true)}>
            View Explanation
          </Button>
        )}
        <Button onClick={onContinue}>Continue</Button>
      </div>
    </>
  );
}
