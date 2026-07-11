import emailjs from '@emailjs/browser'
import { questions } from '../data/questions'
import { EMAILJS_CONFIG, DESTINATION_EMAIL, isEmailjsConfigured } from '../config/emailjs'

// يبني نص البريد الإلكتروني الكامل بالتنسيق المطلوب
export function buildAnswersText(answers, finishedAtIso) {
  const finishedDate = finishedAtIso ? new Date(finishedAtIso) : new Date()
  const dateStr = finishedDate.toLocaleString('ar-EG', {
    dateStyle: 'long',
    timeStyle: 'short',
  })

  const ordinalNames = [
    'الأول',
    'الثاني',
    'الثالث',
    'الرابع',
    'الخامس',
    'السادس',
    'السابع',
    'الثامن',
    'التاسع',
    'العاشر',
    'الحادي عشر',
    'الثاني عشر',
    'الثالث عشر',
    'الرابع عشر',
    'الخامس عشر',
  ]

  let body = 'إجابات سارة على لعبة دادو 🤍\n\n'
  body += `تاريخ الإرسال:\n${dateStr}\n\n`

  questions.forEach((q, idx) => {
    body += `السؤال ${ordinalNames[idx]}:\n${q.question}\nالإجابة:\n${answers[q.id] ?? ''}\n\n`
  })

  return body.trim()
}

// يرسل الإجابات عبر EmailJS. يرجع Promise تُحل بنجاح أو تُرفض بخطأ
export async function sendAnswersEmail(answers, finishedAtIso) {
  if (!isEmailjsConfigured()) {
    throw new Error('EmailJS غير مُعدّ بعد — راجعي ملف .env و README.md')
  }

  const answersText = buildAnswersText(answers, finishedAtIso)

  const templateParams = {
    to_email: DESTINATION_EMAIL,
    subject: 'إجابات سارة على لعبة دادو 🤍',
    finished_at: finishedAtIso || new Date().toISOString(),
    message: answersText,
  }

  return emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
    templateParams,
    { publicKey: EMAILJS_CONFIG.publicKey }
  )
}
