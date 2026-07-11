export default function LoadingScene({ text = 'لحظة يا دلوعة… بحفظ أجوبتك الحلوة 🤍' }) {
  return (
    <div className="glass-card loading-scene">
      <div className="loading-spinner" aria-hidden="true" />
      <p className="feedback-message">{text}</p>
    </div>
  )
}
