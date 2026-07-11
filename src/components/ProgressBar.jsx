export default function ProgressBar({ current, total }) {
  const pct = Math.min(100, Math.round((current / total) * 100))
  return (
    <div className="progress-wrapper">
      <span className="progress-label">
        السؤال {current} من {total}
      </span>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
