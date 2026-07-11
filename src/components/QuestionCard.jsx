import { useEffect, useRef, useState } from 'react'
import { validators } from '../utils/validators'
import { isNonEmpty } from '../utils/normalize'

// بطاقة سؤال واحد — تدعم الأنواع: text / textarea / choice
// props:
//  - question: كائن السؤال من data/questions.js
//  - onAdvance(answerText, meta): يُستدعى عند اكتمال السؤال بنجاح للانتقال للتالي
export default function QuestionCard({ question, onAdvance }) {
  const [value, setValue] = useState('')
  const [phase, setPhase] = useState('input') // input | error | success | choiceReject
  const [shake, setShake] = useState(false)
  const [selectedKey, setSelectedKey] = useState(null)
  const [busy, setBusy] = useState(false)
  const inputRef = useRef(null)

  // إعادة الضبط عند تغيير السؤال
  useEffect(() => {
    setValue('')
    setPhase('input')
    setSelectedKey(null)
    setShake(false)
    setBusy(false)
  }, [question.id])

  function triggerShake() {
    setShake(true)
    setTimeout(() => setShake(false), 500)
  }

  function handleTextSubmit(e) {
    e.preventDefault()
    if (busy) return
    if (question.type === 'textarea') {
      if (!isNonEmpty(value) || value.trim().length < 2) {
        triggerShake()
        return
      }
      setBusy(true)
      setPhase('success')
      return
    }
    // text مع validator
    const validate = validators[question.validator]
    const ok = validate ? validate(value) : isNonEmpty(value)
    if (!ok) {
      triggerShake()
      setPhase('error')
      return
    }
    setBusy(true)
    setPhase('success')
  }

  function handleChoiceClick(optKey) {
    if (busy) return
    setSelectedKey(optKey)

    if (question.validator === 'missYou' || question.validator === 'someoneElse') {
      // أسئلة بها إجابة مقبولة واحدة فقط (السؤال 8 و12)
      if (optKey === question.successOn) {
        setBusy(true)
        setPhase('success')
      } else {
        triggerShake()
        setPhase('choiceReject')
      }
      return
    }

    // اختيار عادي (السؤال 9): كل الخيارات مسموحة وتنتقل للأمام
    setBusy(true)
    setPhase('success')
  }

  function retryChoice() {
    setPhase('input')
    setSelectedKey(null)
    setBusy(false)
  }

  function handleContinue() {
    let finalAnswer = value
    let meta = {}
    if (question.type === 'choice') {
      const opt = question.options.find((o) => o.key === selectedKey)
      finalAnswer = opt ? opt.label : selectedKey
      meta.choiceKey = selectedKey
    }
    onAdvance(finalAnswer, meta)
  }

  const successLines = getSuccessLines(question, selectedKey)

  return (
    <div className={`glass-card question-card ${shake ? 'shake' : ''}`}>
      {phase === 'input' && (
        <>
          <p className="question-text">{question.question}</p>

          {question.type === 'text' && (
            <form onSubmit={handleTextSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <input
                ref={inputRef}
                className="question-input"
                type="text"
                inputMode="text"
                dir="rtl"
                lang="ar"
                placeholder={question.placeholder}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                autoComplete="off"
              />
              <div className="question-actions">
                <button type="submit" className="glass-btn glass-btn-primary question-btn">
                  تأكيد 🤍
                </button>
              </div>
            </form>
          )}

          {question.type === 'textarea' && (
            <form onSubmit={handleTextSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <textarea
                ref={inputRef}
                className="question-input"
                dir="rtl"
                lang="ar"
                placeholder={question.placeholder}
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
              <div className="question-actions">
                <button type="submit" className="glass-btn glass-btn-primary question-btn">
                  {question.saveButtonLabel || 'احفظي إجابتك 🤍'}
                </button>
              </div>
            </form>
          )}

          {question.type === 'choice' && (
            <div className="choice-options">
              {question.options.map((opt) => (
                <button
                  key={opt.key}
                  className="glass-btn choice-btn"
                  onClick={() => handleChoiceClick(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {phase === 'error' && (
        <>
          <p className="question-text">{question.question}</p>
          <p className="feedback-message error">{question.fail}</p>
          <div className="question-actions">
            <button
              className="glass-btn glass-btn-primary question-btn"
              onClick={() => setPhase('input')}
            >
              حاولي تاني 🤍
            </button>
          </div>
        </>
      )}

      {phase === 'choiceReject' && (
        <>
          {question.validator === 'someoneElse' ? (
            <>
              <span className="big-emoji">😠</span>
              <p className="big-word">{question.successOnFailMsg[0]}</p>
              <p className="feedback-message error">{question.successOnFailMsg[1]}</p>
            </>
          ) : (
            <>
              {question.successOnFailMsg.map((line, i) => (
                <p key={i} className="feedback-message error">
                  {line}
                </p>
              ))}
            </>
          )}
          <div className="question-actions">
            <button className="glass-btn glass-btn-primary question-btn" onClick={retryChoice}>
              حاولي مرة تانية 🤍
            </button>
          </div>
        </>
      )}

      {phase === 'success' && (
        <>
          {question.validator === 'missYou' && (
            <div className="mini-hearts" aria-hidden="true">
              💗 🤍 💗
            </div>
          )}
          {question.validator === 'someoneElse' && (
            <div className="mini-hearts" aria-hidden="true">
              💗 🤍 💗
            </div>
          )}
          {successLines.map((line, i) => (
            <p key={i} className="feedback-message" style={{ animationDelay: `${i * 0.15}s` }}>
              {line}
            </p>
          ))}
          <div className="question-actions">
            <button className="glass-btn glass-btn-primary question-btn" onClick={handleContinue}>
              نكمل 🤍
            </button>
          </div>
        </>
      )}
    </div>
  )
}

function getSuccessLines(question, selectedKey) {
  if (question.validator === 'iphone') {
    const specific = question.successMsgByKey[selectedKey]
    return [specific, question.successCommon].filter(Boolean)
  }
  return question.success || []
}
