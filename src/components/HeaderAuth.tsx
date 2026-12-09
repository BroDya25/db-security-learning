interface HeaderAuthProps {
  loggedIn: boolean;
  onToggle: () => void;
}

function LogInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 2.5h5.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H6M7 5.5 9.5 8 7 10.5M9.5 8H2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeaderAuth({ loggedIn, onToggle }: HeaderAuthProps) {
  if (loggedIn) {
    return (
      <button type="button" className="header-auth header-auth--profile" onClick={onToggle}>
        <span className="header-auth__avatar" aria-hidden="true">
          B
        </span>
        My profile
      </button>
    );
  }
  return (
    <button type="button" className="header-auth" onClick={onToggle}>
      <LogInIcon />
      Log in
    </button>
  );
}
