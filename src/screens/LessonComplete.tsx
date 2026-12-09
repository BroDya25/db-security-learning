import { TOPICS } from "../data/course";
import { PageHeading } from "../components/PageHeading";
import { Pill } from "../components/Pill";
import { Button } from "../components/Button";
import { ProgressBar } from "../components/ProgressBar";

interface LessonCompleteProps {
  completedCount: number;
  percent: number;
  onBackToLessons: () => void;
}

/** F7 — lesson completed */
export function LessonComplete({ completedCount, percent, onBackToLessons }: LessonCompleteProps) {
  return (
    <>
      <PageHeading title="Lesson completed" subtitle="You passed the SQL Injection theory check." />

      <section className="card complete">
        <div className="complete__hero">
          <div className="complete__badge" aria-hidden="true">
            ✓
          </div>
          <h2 className="complete__title">Congratulations!</h2>
          <p className="complete__sub">SQL Injection · Module 04 completed</p>
        </div>

        <div className="progress-panel">
          <h3 className="progress-panel__label">YOUR PROGRESS</h3>
          <div className="progress-panel__row">
            <p className="progress-panel__count">
              {completedCount} of {TOPICS.length} topics completed
            </p>
            <Pill tone="success">{percent}% complete</Pill>
          </div>
          <ProgressBar percent={percent} large label="Your progress" />
        </div>

        <div className="complete__next">
          <Pill tone="brand">NEXT: SQL Injection practice</Pill>
          <Pill>Apply your knowledge to real SQL code</Pill>
        </div>
      </section>

      <div className="actions">
        <Button variant="neutral" onClick={onBackToLessons}>
          Back to Lessons
        </Button>
      </div>
    </>
  );
}
