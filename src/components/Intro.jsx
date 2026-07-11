import { useEffect, useState } from 'react'
import { introLines } from '../data/questions'

const LINE_DISPLAY_MS = 2600

// المقدمة المتحركة: تعرض العبارات واحدة تلو الأخرى، ثم زر "العب الآن"
export default function Intro({ onStart }) {
  const [index, setIndex] = useState(0)
  const [fadingOut, setFadingOut] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    if (index >= introLines.length) {
      setShowButton(true)
      return
    }
    const fadeTimer = setTimeout(() => setFadingOut(true), LINE_DISPLAY_MS - 500)
    const nextTimer = setTimeout(() => {
      setFadingOut(false)
      setIndex((i) => i + 1)
    }, LINE_DISPLAY_MS)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(nextTimer)
    }
  }, [index])

  return (
    <div className="stage-wrapper">
      <div className="intro-wrapper">
        {index < introLines.length && (
          <p className={`intro-line ${fadingOut ? 'intro-fade-out' : ''}`}>{introLines[index]}</p>
        )}
      </div>
      {showButton && (
        <div className="play-btn-wrapper">
          <button className="glass-btn glass-btn-primary play-btn" onClick={onStart}>
            العب الآن 🤍
          </button>
        </div>
      )}
    </div>
  )
}
