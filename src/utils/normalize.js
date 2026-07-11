// =====================================================================
// أدوات تطبيع النصوص العربية والتواريخ قبل مقارنة الإجابات
// =====================================================================

// إزالة التشكيل العربي (الفتحة، الضمة، الكسرة، السكون، الشدة، التنوين...)
const ARABIC_DIACRITICS = /[\u064B-\u0652\u0670\u0656-\u065F\u06D6-\u06ED]/g

// إزالة التطويل (الكشيدة)
const TATWEEL = /\u0640/g

export function normalizeArabicText(input) {
  if (typeof input !== 'string') return ''
  let s = input.trim()
  s = s.replace(ARABIC_DIACRITICS, '')
  s = s.replace(TATWEEL, '')
  // توحيد أشكال الألف والهمزات
  s = s.replace(/[أإآا]/g, 'ا')
  s = s.replace(/ى/g, 'ي')
  s = s.replace(/ؤ/g, 'و')
  s = s.replace(/ئ/g, 'ي')
  // توحيد التاء المربوطة والهاء لأغراض المقارنة
  s = s.replace(/ة/g, 'ه')
  // إزالة المسافات الزائدة والمتكررة
  s = s.replace(/\s+/g, ' ').trim()
  // حذف علامات ترقيم شائعة لا تؤثر على المعنى
  s = s.replace(/[.,!؟?؛;:"'«»]/g, '')
  return s
}

// تطبيع عام (عربي/إنجليزي): مسافات + حالة أحرف إنجليزية
export function normalizeGeneral(input) {
  if (typeof input !== 'string') return ''
  let s = normalizeArabicText(input)
  s = s.toLowerCase()
  return s
}

// إزالة كل المسافات (لمقارنة أسماء مكتوبة بأحرف متفرقة مثل "C T R")
export function stripAllSpaces(input) {
  return normalizeGeneral(input).replace(/\s+/g, '')
}

// تطبيع تاريخ مكتوب بأي فاصل (/ أو - أو مسافة) إلى [يوم, شهر, سنة]
export function extractDateParts(input) {
  if (typeof input !== 'string') return null
  const parts = input
    .trim()
    .split(/[^0-9]+/)
    .filter(Boolean)
    .map((n) => parseInt(n, 10))
  if (parts.length !== 3) return null
  if (parts.some((n) => Number.isNaN(n))) return null
  return parts
}

export function isSameDate(input, target) {
  const parts = extractDateParts(input)
  if (!parts) return false
  return parts[0] === target[0] && parts[1] === target[1] && parts[2] === target[2]
}

// التحقق من عدم كون النص فارغًا بعد التطبيع
export function isNonEmpty(input) {
  return normalizeGeneral(input).length > 0
}
