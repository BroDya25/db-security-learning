import { CORRECT_REVIEW } from "../data/course";
import { PageHeading } from "../components/PageHeading";
import { Button } from "../components/Button";

interface QuizCorrectProps {
  onStartPractice: () => void;
}

/** F4 — correct answer review */
export function QuizCorrect({ onStartPractice }: QuizCorrectProps) {
  return (
    <>
      <PageHeading title="You got it right!" subtitle="Review the concept behind the correct answer." />

      <div className="stack-16">
        <section className="card card--success verdict verdict--success">
          <div className="verdict__badge" aria-hidden="true">
            ✓
          </div>
          <div>
            <h2 className="verdict__title">Correct Answer!</h2>
            <p className="verdict__text">You identified the parameterized query.</p>
          </div>
        </section>

        <section className="card explain-card">
          <h2 className="explain-card__title">The safe answer is B</h2>
          <div className="code-block">
            {CORRECT_REVIEW.snippet.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <h3 className="explain-card__subtitle">Why is B correct?</h3>
          <p className="explain-card__body">{CORRECT_REVIEW.body}</p>
          <div className="callout callout--success">
            <span className="callout__icon" aria-hidden="true">
              ✓
            </span>
            <div>
              <p className="callout__title">Key principle</p>
              <p className="callout__text">{CORRECT_REVIEW.principle}</p>
            </div>
          </div>
        </section>
      </div>

      <div className="actions">
        <Button onClick={onStartPractice}>Start Practice</Button>
      </div>
    </>
  );
}
