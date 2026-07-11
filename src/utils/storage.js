// =====================================================================
// حفظ واسترجاع تقدّم اللعبة من localStorage حتى لا يضيع عند إغلاق الصفحة
// =====================================================================

const STORAGE_KEY = 'dado_game_progress_v1'

const defaultState = {
  stage: 'intro', // intro | question | transition | ending
  currentIndex: 0, // فهرس السؤال الحالي (0..14)
  answers: {}, // { [questionId]: answerText }
  choiceMeta: {}, // بيانات إضافية للأسئلة ذات الخيارات (مثال: الخيار الحقيقي بالسؤال 9)
  emailSent: false,
  finishedAt: null,
}

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...defaultState }
    const parsed = JSON.parse(raw)
    return { ...defaultState, ...parsed }
  } catch (e) {
    return { ...defaultState }
  }
}

export function saveProgress(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    // تجاهل أخطاء التخزين (مثلًا وضع التصفح الخاص)
  }
}

export function clearProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch (e) {
    /* noop */
  }
}

export { defaultState }
