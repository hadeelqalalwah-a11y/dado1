import { useState } from 'react'

// يعرض الصورة الحقيقية إن وُجدت، وإلا Placeholder أنيق بدل ظهور خطأ
export default function ImageWithFallback({ src, alt, placeholderIcon = '🤍', placeholderText }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="photo-placeholder">
        <span className="ph-icon">{placeholderIcon}</span>
        <span>{placeholderText || 'ضعي الصورة هنا لاحقًا'}</span>
      </div>
    )
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} />
}
