import { PageHeading } from "../components/PageHeading";
import { Pill } from "../components/Pill";
import { Button } from "../components/Button";

interface LessonProps {
  onContinue: () => void;
}

/** F2 — SQL injection lesson */
export function Lesson({ onContinue }: LessonProps) {
  return (
    <>
      <PageHeading
        title="Understand SQL Injection"
        subtitle="Learn how untrusted input can change SQL behavior and how to prevent it."
      />

      <div className="pill-row">
        <Pill tone="brand">MODULE 04 — SQL INJECTION</Pill>
        <Pill>Beginner · 8 min</Pill>
      </div>

      <section className="card">
        <h2 className="lesson-card__title">What is SQL Injection?</h2>
        <p className="lesson-card__body">
          SQL injection occurs when untrusted input is treated as part of a SQL command. An attacker may manipulate
          the query, expose data or bypass intended checks.
        </p>
      </section>

      <div className="compare">
        <section className="compare__panel compare__panel--unsafe">
          <h2 className="compare__title">
            <span aria-hidden="true">✕</span>
            <span>Unsafe SQL Query</span>
          </h2>
          <div className="code-block">
            <p>{`sql = "SELECT * FROM users WHERE name = '" + userInput + "'"`}</p>
          </div>
          <p className="compare__note">User input becomes part of the SQL command.</p>
        </section>

        <section className="compare__panel compare__panel--safe">
          <h2 className="compare__title">
            <span aria-hidden="true">✓</span>
            <span>Parameterized Query</span>
          </h2>
          <div className="code-block">
            <p>{`sql = "SELECT * FROM users WHERE name = ?"`}</p>
            <p>cursor.execute(sql, [userInput])</p>
          </div>
          <p className="compare__note">Input is bound separately from SQL instructions.</p>
        </section>
      </div>

      <section className="card card--success">
        <h2 className="takeaway__label">KEY TAKEAWAY</h2>
        <p className="takeaway__text">
          Always keep user-supplied values separate from SQL instructions. Use parameters supported by the database
          driver.
        </p>
      </section>

      <div className="actions">
        <Button onClick={onContinue}>Continue to Quiz</Button>
      </div>
    </>
  );
}
