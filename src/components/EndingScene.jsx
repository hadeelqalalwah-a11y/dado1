import { endingScene } from '../data/questions'
import { ASSETS } from '../config/site'
import ImageWithFallback from './ImageWithFallback'

// المشهد الختامي: صورة الثنائي + رسائل متتالية + العبارة الرئيسية
export default function EndingScene({ onReplay }) {
  return (
    <div className="ending-scene">
      <div className="ending-photo-frame glass-card">
        <ImageWithFallback
          src={ASSETS.couplePhoto}
          alt="صورتنا سوا"
          placeholderIcon="🤍"
          placeholderText="ضعي صورتكم هنا (couple-photo.jpg)"
        />
      </div>

      {endingScene.lines.map((line, i) => (
        <p key={i} className="ending-line" style={{ animationDelay: `${i * 0.15}s` }}>
          {line}
        </p>
      ))}

      <h2 className="ending-headline">{endingScene.headline}</h2>
      <p className="ending-date">{endingScene.dateLine}</p>

      <button className="glass-btn replay-btn" onClick={onReplay}>
        {endingScene.replayLabel}
      </button>
    </div>
  )
}
