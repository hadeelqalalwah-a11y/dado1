import { useEffect, useRef, useState } from 'react'
import { questions, totalQuestions } from './data/questions'
import { loadProgress, saveProgress, clearProgress, defaultState } from './utils/storage'
import { sendAnswersEmail } from './utils/email'

import AmbientBackground from './components/AmbientBackground'
import SecretHeart from './components/SecretHeart'
import MusicControl from './components/MusicControl'
import Intro from './components/Intro'
import ProgressBar from './components/ProgressBar'
import QuestionCard from './components/QuestionCard'
import KissScene from './components/KissScene'
import LoadingScene from './components/LoadingScene'
import EndingScene from './components/EndingScene'

const KISS_AFTER_QUESTION_ID = 11

export default function App() {
  const [state, setState] = useState(() => loadProgress())
  const [musicStarted, setMusicStarted] = useState(false)
  const [emailError, setEmailError] = useState(false)
  const [resending, setResending] = useState(false)
  const advancingRef = useRef(false) // حماية من الضغط المتكرر

  useEffect(() => {
    saveProgress(state)
  }, [state])

  // إذا كانت اللعبة قد بدأت مسبقًا (بعد تحديث الصفحة)، فعّلي الموسيقى تلقائيًا (قد يمنعها المتصفح بدون تفاعل)
  useEffect(() => {
    if (state.stage !== 'intro') {
      setMusicStarted(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function handleStart() {
    setMusicStarted(true)
    setState((s) => ({ ...s, stage: 'question', currentIndex: 0 }))
  }

  async function handleAdvance(answerText, meta) {
    if (advancingRef.current) return
    advancingRef.current = true
    setTimeout(() => {
      advancingRef.current = false
    }, 600)

    const currentQuestion = questions[state.currentIndex]
    const newAnswers = { ...state.answers, [currentQuestion.id]: answerText }
    const newChoiceMeta = meta?.choiceKey
      ? { ...state.choiceMeta, [currentQuestion.id]: meta.choiceKey }
      : state.choiceMeta

    const nextIndex = state.currentIndex + 1
    const isLastQuestion = nextIndex >= totalQuestions

    if (isLastQuestion) {
      const finishedAt = new Date().toISOString()
      setState((s) => ({
        ...s,
        answers: newAnswers,
        choiceMeta: newChoiceMeta,
        stage: 'sending',
        currentIndex: nextIndex,
        finishedAt,
      }))
      await trySendEmail(newAnswers, finishedAt)
      return
    }

    if (currentQuestion.id === KISS_AFTER_QUESTION_ID) {
      setState((s) => ({
        ...s,
        answers: newAnswers,
        choiceMeta: newChoiceMeta,
        stage: 'kiss',
        currentIndex: nextIndex,
      }))
      return
    }

    setState((s) => ({
      ...s,
      answers: newAnswers,
      choiceMeta: newChoiceMeta,
      stage: 'question',
      currentIndex: nextIndex,
    }))
  }

  async function trySendEmail(answers, finishedAt) {
    try {
      await sendAnswersEmail(answers, finishedAt)
      setEmailError(false)
      setState((s) => ({ ...s, stage: 'ending', emailSent: true }))
    } catch (err) {
      setEmailError(true)
      setState((s) => ({ ...s, stage: 'ending', emailSent: false }))
    }
  }

  async function handleResend() {
    if (resending) return
    setResending(true)
    try {
      await sendAnswersEmail(state.answers, state.finishedAt)
      setEmailError(false)
      setState((s) => ({ ...s, emailSent: true }))
    } catch (err) {
      setEmailError(true)
    } finally {
      setResending(false)
    }
  }

  function handleKissContinue() {
    setState((s) => ({ ...s, stage: 'question' }))
  }

  function handleReplay() {
    // نرجع للمقدمة من جديد، لكن لا نعيد إرسال البريد إذا كان قد أُرسل مسبقًا
    setMusicStarted(false)
    setState((s) => ({
      ...defaultState,
      emailSent: s.emailSent,
    }))
    clearProgress()
  }

  return (
    <div className="app-shell">
      <AmbientBackground />
      <SecretHeart />
      <MusicControl shouldPlay={musicStarted} />

      <div className="stage-wrapper">
        {state.stage === 'intro' && <Intro onStart={handleStart} />}

        {state.stage === 'question' && (
          <>
            <ProgressBar current={state.currentIndex + 1} total={totalQuestions} />
            <QuestionCard
              key={questions[state.currentIndex].id}
              question={questions[state.currentIndex]}
              onAdvance={handleAdvance}
            />
          </>
        )}

        {state.stage === 'kiss' && <KissScene onContinue={handleKissContinue} />}

        {state.stage === 'sending' && <LoadingScene />}

        {state.stage === 'ending' && (
          <>
            <EndingScene onReplay={handleReplay} />
            {!state.emailSent && (
              <button className="glass-btn resend-btn" onClick={handleResend} disabled={resending}>
                {resending ? 'جارِ إعادة الإرسال…' : 'إعادة إرسال الإجابات'}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
