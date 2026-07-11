import { useMemo } from 'react'

// خلفية متحركة بقلوب وجزيئات ضوئية ناعمة — تحترم إعداد تقليل الحركة تلقائيًا عبر CSS
const SYMBOLS = ['🤍', '✨', '💗']

function seededParticles(count) {
  const particles = []
  for (let i = 0; i < count; i++) {
    particles.push({
      id: i,
      left: Math.round(Math.random() * 100),
      size: 14 + Math.round(Math.random() * 16),
      duration: 14 + Math.round(Math.random() * 12),
      delay: Math.round(Math.random() * 12),
      drift: Math.round((Math.random() - 0.5) * 80),
      symbol: SYMBOLS[i % SYMBOLS.length],
    })
  }
  return particles
}

export default function AmbientBackground() {
  const particles = useMemo(() => seededParticles(14), [])

  return (
    <div className="ambient-bg" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ambient-particle"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  )
}
