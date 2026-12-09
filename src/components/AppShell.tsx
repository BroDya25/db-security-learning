import type { ReactNode, RefObject } from "react";
import { GlobalHeader } from "./GlobalHeader";
import { Sidebar } from "./Sidebar";

interface AppShellProps {
  activeTopicId: number | null;
  percent: number;
  loggedIn: boolean;
  mainRef: RefObject<HTMLElement>;
  onHome: () => void;
  onSelectTopic: (id: number) => void;
  onToggleAuth: () => void;
  children: ReactNode;
}

export function AppShell({
  activeTopicId,
  percent,
  loggedIn,
  mainRef,
  onHome,
  onSelectTopic,
  onToggleAuth,
  children,
}: AppShellProps) {
  return (
    <>
      <GlobalHeader onHome={onHome} loggedIn={loggedIn} onToggleAuth={onToggleAuth} />
      <div className="shell">
        <Sidebar activeTopicId={activeTopicId} percent={percent} onSelectTopic={onSelectTopic} />
        <main className="main" ref={mainRef}>
          <div className="main__inner">{children}</div>
        </main>
      </div>
    </>
  );
}
