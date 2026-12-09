interface ProgressBarProps {
  percent: number;
  large?: boolean;
  label?: string;
}

export function ProgressBar({ percent, large = false, label = "Course progress" }: ProgressBarProps) {
  return (
    <div
      className={`progress-bar${large ? " progress-bar--lg" : ""}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <div className="progress-bar__fill" style={{ width: `${percent}%` }} />
    </div>
  );
}
