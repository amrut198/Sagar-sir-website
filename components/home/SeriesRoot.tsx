import "./series.css";

export default function SeriesRoot({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`series-root ${className}`}>{children}</div>;
}
