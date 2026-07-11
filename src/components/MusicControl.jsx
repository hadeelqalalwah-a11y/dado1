import { useEffect, useRef, useState } from 'react'
import { ASSETS } from '../config/site'

// زر زجاجي صغير للتحكم بالموسيقى: تشغيل / إيقاف مؤقت / كتم
// ابحثي هنا إذا حبيتِ تغيّري مسار ملف الموسيقى (config/site.js)
export default function MusicControl({ shouldPlay }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const startedRef = useRef(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0
    audio.loop = true
  }, [])

  useEffect(() => {
    if (shouldPlay && !startedRef.current) {
      startedRef.current = true
      const audio = audioRef.current
      if (!audio) return
      audio
        .play()
        .then(() => {
          setPlaying(true)
          fadeIn(audio)
        })
        .catch(() => {
          // تجاهل: بعض المتصفحات قد تمنع التشغيل التلقائي حتى بعد الضغط
        })
    }
  }, [shouldPlay])

  function fadeIn(audio) {
    const targetVolume = 0.35
    let vol = 0
    const step = () => {
      vol += 0.03
      if (vol >= targetVolume) {
        audio.volume = targetVolume
        return
      }
      audio.volume = vol
      requestAnimationFrame(step)
      setTimeout(step, 60)
    }
    setTimeout(step, 60)
  }

  function togglePlayPause() {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().catch(() => {})
      setPlaying(true)
    }
  }

  function toggleMute() {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setMuted(audio.muted)
  }

  return (
    <div className="music-control">
      {/* ضعي ملف الموسيقى داخل public/assets/romantic-music.mp3 */}
      <audio ref={audioRef} src={ASSETS.music} preload="auto" />
      <button
        className="glass-btn"
        onClick={togglePlayPause}
        aria-label={playing ? 'إيقاف الموسيقى مؤقتًا' : 'تشغيل الموسيقى'}
        title={playing ? 'إيقاف مؤقت' : 'تشغيل'}
      >
        {playing ? '⏸' : '▶'}
      </button>
      <button
        className="glass-btn"
        onClick={toggleMute}
        aria-label={muted ? 'إلغاء الكتم' : 'كتم الصوت'}
        title={muted ? 'إلغاء الكتم' : 'كتم الصوت'}
      >
        {muted ? '🔇' : '🔊'}
      </button>
    </div>
  )
}
