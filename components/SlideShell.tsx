interface SlideShellProps {
  title: string;
  actionTitle?: string;
  num: number;
  source?: string;
  children: React.ReactNode;
}

export default function SlideShell({
  title,
  actionTitle,
  num,
  source,
  children,
}: SlideShellProps) {
  return (
    <div className="slide">
      <div className="slide-topbar" />
      <div className="slide-header">
        <h1>{title}</h1>
        <span className="slide-number">{String(num).padStart(2, "0")}</span>
      </div>
      {actionTitle ? (
        <div className="action-title">
          <p>{actionTitle}</p>
        </div>
      ) : null}
      <div className="slide-body">{children}</div>
      <div className="slide-footer">
        <span>{source || "Mock data for planning"}</span>
        <span>The Manila Penography | Bscale Labs</span>
      </div>
    </div>
  );
}
