import { TOPICS } from "../data/course";
import { Pill } from "./Pill";
import { ProgressBar } from "./ProgressBar";

interface SidebarProps {
  activeTopicId: number | null;
  percent: number;
  onSelectTopic: (id: number) => void;
}

export function Sidebar({ activeTopicId, percent, onSelectTopic }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Course content">
      <div className="sidebar__head">
        <span className="sidebar__title">COURSE CONTENT</span>
        <Pill tone="brand">{TOPICS.length} TOPICS</Pill>
      </div>

      <ol className="topic-list">
        {TOPICS.map((topic) => {
          const num = String(topic.id).padStart(2, "0");
          const content = (
            <>
              <span className="topic-link__num">{num}</span>
              {topic.title}
            </>
          );
          const isActive = topic.id === activeTopicId;
          return (
            <li key={topic.id}>
              {topic.available ? (
                <button
                  type="button"
                  className={`topic-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => onSelectTopic(topic.id)}
                >
                  {content}
                </button>
              ) : (
                <div className="topic-link">{content}</div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="progress-card">
        <p className="progress-card__label">COURSE PROGRESS</p>
        <div className="progress-card__row">
          <span className="progress-card__value">{percent}%</span>
          <span className="progress-card__caption">Learning journey</span>
        </div>
        <ProgressBar percent={percent} />
      </div>
    </aside>
  );
}
