// =====================================================================
// دوال التحقق من صحة كل إجابة — كل سؤال له validator خاص بالاسم
// عدّلي هنا فقط إذا حبيتِ تغيّري منطق قبول إجابة معينة
// =====================================================================
import { normalizeGeneral, stripAllSpaces, isSameDate, isNonEmpty } from './normalize'

// السؤال 1: التاريخ 22/2/2019 بأي شكل فواصل
function checkDate(input) {
  if (!isNonEmpty(input)) return false
  return isSameDate(input, [22, 2, 2019])
}

// السؤال 2: دادو
function checkNickname(input) {
  if (!isNonEmpty(input)) return false
  return normalizeGeneral(input) === normalizeGeneral('دادو')
}

// السؤال 3: الحمام (اقبل مع/بدون "ال")
function checkPlace(input) {
  if (!isNonEmpty(input)) return false
  let n = normalizeGeneral(input)
  n = n.replace(/^ال/, '').replace(/\s+/g, '')
  const target = normalizeGeneral('الحمام').replace(/^ال/, '')
  return n === target || n === 'حمام'
}

// السؤال 4: مطعم CTR بكل الأشكال الممكنة
function checkRestaurant(input) {
  if (!isNonEmpty(input)) return false
  const n = stripAllSpaces(input)
  // القائمة الأصلية من الأشكال المقبولة (مطبّعة بدون مسافات)
  const rawAccepted = ['CTR', 'C T R', 'سي تي ار', 'سي تي آر', 'سيتي ار', 'سيتي آر']
  const normalizedAccepted = rawAccepted.map((a) => stripAllSpaces(a))
  return normalizedAccepted.includes(n)
}

// السؤال 5: دار/بيت خالتي
function checkAuntHouse(input) {
  if (!isNonEmpty(input)) return false
  const n = normalizeGeneral(input)
  const hasAunt = n.includes('خالتي')
  const hasHouseWord = n.includes('دار') || n.includes('بيت')
  return hasAunt && hasHouseWord
}

// السؤال 7: ببجي / PUBG
function checkGame(input) {
  if (!isNonEmpty(input)) return false
  const n = stripAllSpaces(input)
  const accepted = ['ببجي', 'بوبجي', 'pubg']
  return accepted.includes(n)
}

// السؤال 11: هدية (عقد/قلادة/سلسال...) — تقبل جمل أطول تحتوي الكلمة
function checkGift(input) {
  if (!isNonEmpty(input)) return false
  const n = normalizeGeneral(input)
  const keywords = ['عقد', 'قلاده', 'سنسال', 'سلسال', 'سلسله']
  return keywords.some((k) => n.includes(k))
}

// السؤال 15: الاسم النهائي
function checkFinalName(input) {
  if (!isNonEmpty(input)) return false
  const n = normalizeGeneral(input).replace(/\s+/g, '')
  const accepted = ['ساره', 'ساسو', 'انا'].map((a) => normalizeGeneral(a).replace(/\s+/g, ''))
  return accepted.includes(n)
}

export const validators = {
  date: checkDate,
  nickname: checkNickname,
  place: checkPlace,
  restaurant: checkRestaurant,
  auntHouse: checkAuntHouse,
  game: checkGame,
  gift: checkGift,
  finalName: checkFinalName,
}
