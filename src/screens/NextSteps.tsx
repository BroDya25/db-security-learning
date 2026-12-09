import { PageHeading } from "../components/PageHeading";
import { Pill } from "../components/Pill";
import { Button } from "../components/Button";

interface NextStepsProps {
  onRetry: () => void;
  onBackToLesson: () => void;
}

/** F6 — what to do after an incorrect answer */
export function NextSteps({ onRetry, onBackToLesson }: NextStepsProps) {
  return (
    <>
      <PageHeading
        title="What would you like to do next?"
        subtitle="Choose how to continue after reviewing the incorrect answer."
      />

      <div className="stack-16 stack-14">
        <section className="card choice">
          <Pill tone="brand">01</Pill>
          <div className="choice__text">
            <h2 className="choice__title">Retry Question</h2>
            <p className="choice__desc">Reset the previous selection and answer the question once more.</p>
          </div>
          <Button onClick={onRetry}>Retry Question</Button>
        </section>

        <section className="card choice">
          <Pill tone="brand">03</Pill>
          <div className="choice__text">
            <h2 className="choice__title">Continue Learning</h2>
            <p className="choice__desc">Return to the lesson content; the quiz remains incomplete.</p>
          </div>
          <Button variant="neutral" onClick={onBackToLesson}>
            Back to Lesson
          </Button>
        </section>
      </div>

      <div>
        <Pill tone="warning">The lesson is not marked complete until the question is answered correctly.</Pill>
      </div>
    </>
  );
}
