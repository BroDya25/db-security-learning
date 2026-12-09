interface PageHeadingProps {
  title: string;
  subtitle: string;
}

/** The h1 is focusable (tabIndex -1) so App can move focus here when the screen changes. */
export function PageHeading({ title, subtitle }: PageHeadingProps) {
  return (
    <header>
      <h1 className="page-title" tabIndex={-1}>
        {title}
      </h1>
      <p className="page-sub">{subtitle}</p>
    </header>
  );
}
