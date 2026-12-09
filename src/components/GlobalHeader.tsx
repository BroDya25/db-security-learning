import { HeaderAuth } from "./HeaderAuth";

interface GlobalHeaderProps {
  onHome: () => void;
  loggedIn: boolean;
  onToggleAuth: () => void;
}

export function GlobalHeader({ onHome, loggedIn, onToggleAuth }: GlobalHeaderProps) {
  return (
    <div className="app-header">
      <button type="button" className="brand" onClick={onHome} aria-label="Database Security — go to course overview">
        <span className="brand__mark" aria-hidden="true">
          ◆
        </span>
        <span>
          <span className="brand__title">Database Security</span>
          <span className="brand__tagline">INTERACTIVE LEARNING PLATFORM</span>
        </span>
      </button>
      <HeaderAuth loggedIn={loggedIn} onToggle={onToggleAuth} />
    </div>
  );
}
