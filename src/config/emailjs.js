// =====================================================================
// إعدادات EmailJS — لا تضعي أي كلمة سر هنا، فقط معرّفات EmailJS العامة
// اقرأي ملف README.md لمعرفة كيفية الحصول على هذه القيم
// =====================================================================

export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
}

// البريد الإلكتروني الذي تُرسل إليه الإجابات
// (هذا ليس سرًا حساسًا، لكنه لا يُعرض أبدًا داخل واجهة الموقع)
export const DESTINATION_EMAIL = 'hadeelqalalwah@gmail.com'

export function isEmailjsConfigured() {
  return Boolean(
    EMAILJS_CONFIG.serviceId && EMAILJS_CONFIG.templateId && EMAILJS_CONFIG.publicKey
  )
}
