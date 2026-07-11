import { useEffect, useRef, useState } from 'react'
import { kissScene } from '../data/questions'
import { ASSETS } from '../config/site'

// المشهد الرومانسي الفاصل بين السؤال 11 والسؤال 12
export default function KissScene({ onContinue }) {
  const [showButton, setShowButton] = useState(false)
  const soundRef = useRef(null)

  useEffect(() => {
    // تشغيل صوت قبلة خفيف اختياري إن وُجد الملف
    if (soundRef.current) {
      soundRef.current.volume = 0.5
      soundRef.current.play().catch(() => {})
    }
    const t = setTimeout(() => setShowButton(true), 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="glass-card kiss-scene">
      <audio ref={soundRef} src={ASSETS.kissSound} preload="auto" />
      <span className="kiss-emoji" aria-hidden="true">
        💋
      </span>
      <p className="kiss-title">{kissScene.title}</p>
      {kissScene.lines.map((line, i) => (
        <p key={i} className="kiss-line">
          {line}
        </p>
      ))}
      {showButton && (
        <button className="glass-btn glass-btn-primary question-btn" onClick={onContinue}>
          {kissScene.continueLabel}
        </button>
      )}
    </div>
  )
}
