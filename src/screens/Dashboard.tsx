import { SQL_TOPIC_ID, TOPICS } from "../data/course";
import { PageHeading } from "../components/PageHeading";
import { Pill } from "../components/Pill";

interface DashboardProps {
  completed: number[];
  onOpenTopic: (id: number) => void;
}

/** F1 — course overview */
export function Dashboard({ completed, onOpenTopic }: DashboardProps) {
  return (
    <>
      <PageHeading
        title="Welcome to Database Security"
        subtitle="Choose a topic, explore core concepts and track your learning progress."
      />

      <div className="hero-row">
        <div className="card card--brand hero-row__path">
          <Pill tone="brand">YOUR LEARNING PATH</Pill>
          <h2 className="hero-row__headline">Build practical database security skills.</h2>
          <p className="hero-row__copy">12 focused modules, clear examples and interactive checks.</p>
        </div>
        <div className="card stat">
          <span className="stat__value">{TOPICS.length}</span>
          <span className="stat__label">COURSE TOPICS</span>
        </div>
      </div>

      <div className="topic-grid">
        {TOPICS.map((topic) => {
          const isComplete = completed.includes(topic.id);
          const isCurrent = !isComplete && topic.id === SQL_TOPIC_ID;
          const status = isComplete ? "Completed" : isCurrent ? "In progress" : "Not started";
          const cls = `topic-card${isComplete ? " is-complete" : ""}${isCurrent ? " is-current" : ""}`;
          const body = (
            <>
              <div className="topic-card__head">
                <Pill tone={isCurrent ? "brand" : "muted"}>{String(topic.id).padStart(2, "0")}</Pill>
                <span className="topic-card__status">{status}</span>
              </div>
              <h2 className="topic-card__title">{topic.title}</h2>
              <p className="topic-card__summary">{topic.summary}</p>
              <div className="topic-card__foot">
                <span className="topic-card__pct">{isComplete ? "100%" : "0%"}</span>
                <span className="topic-card__cta">Explore topic →</span>
              </div>
            </>
          );
          return topic.available ? (
            <button key={topic.id} type="button" className={cls} onClick={() => onOpenTopic(topic.id)}>
              {body}
            </button>
          ) : (
            <article key={topic.id} className={cls}>
              {body}
            </article>
          );
        })}
      </div>
    </>
  );
}
