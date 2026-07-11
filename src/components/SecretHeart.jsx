import { useState } from 'react'
import { secretMessage } from '../data/questions'
import { ASSETS } from '../config/site'
import ImageWithFallback from './ImageWithFallback'

// القلب الزجاجي السري — يظهر دائمًا، ويفتح رسالة سرية بكلمة سر
// ملاحظة أمان: التحقق من كلمة السر يتم بالكامل في الواجهة الأمامية (المتصفح)،
// لذلك هذا ليس حماية حقيقية آمنة، بل مجرد لمسة تفاعلية رومانسية.
export default function SecretHeart() {
  const [open, setOpen] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [pwd, setPwd] = useState('')
  const [error, setError] = useState(false)

  function closeModal() {
    setOpen(false)
    setError(false)
    setPwd('')
  }

  function tryUnlock(e) {
    e.preventDefault()
    if (pwd.trim() === secretMessage.password) {
      setUnlocked(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  return (
    <>
      <button
        className="secret-heart-btn"
        data-tooltip={secretMessage.tooltip}
        aria-label={secretMessage.tooltip}
        onClick={() => setOpen(true)}
      >
        💗
      </button>

      {open && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="glass-card modal-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button className="glass-btn modal-close-btn" onClick={closeModal} aria-label="إغلاق">
              ✕
            </button>

            {!unlocked && (
              <>
                <p className="question-text">{secretMessage.lockedText}</p>
                <form onSubmit={tryUnlock} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <input
                    type="password"
                    className="question-input"
                    placeholder={secretMessage.passwordPlaceholder}
                    value={pwd}
                    onChange={(e) => setPwd(e.target.value)}
                    dir="rtl"
                    inputMode="numeric"
                  />
                  {error && <p className="feedback-message error">{secretMessage.wrongPasswordMsg}</p>}
                  <button type="submit" className="glass-btn glass-btn-primary question-btn">
                    {secretMessage.unlockButtonLabel}
                  </button>
                </form>
              </>
            )}

            {unlocked && (
              <>
                <div className="secret-photo-frame">
                  <ImageWithFallback
                    src={ASSETS.secretPhoto}
                    alt="رسالة سرية"
                    placeholderIcon="💗"
                    placeholderText="ضعي صورة هنا (secret-photo.jpg)"
                  />
                </div>
                {secretMessage.lines.map((line, i) => (
                  <p key={i} className="feedback-message" style={{ animationDelay: `${i * 0.15}s` }}>
                    {line}
                  </p>
                ))}
                <p className="big-word">{secretMessage.finalLine}</p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
