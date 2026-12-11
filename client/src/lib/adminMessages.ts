/**
 * The admin panel is Arabic. The API answers in English, so every message that
 * can surface in it passes through here first: a known message is translated,
 * anything else keeps its text rather than being replaced by a generic line.
 */
const ADMIN_MESSAGES: Record<string, string> = {
  'Too many requests from this IP address, please try again after 15 minutes.':
    'طلبات كثيرة من هذا العنوان، يرجى المحاولة بعد 15 دقيقة',
  'Too many login attempts, please try again later.':
    'محاولات دخول كثيرة، يرجى المحاولة بعد قليل',
  'Invalid email or password.': 'بيانات الدخول غير صحيحة، يرجى المحاولة مجدداً',
  'Please provide both email and password.': 'يرجى إدخال البريد الإلكتروني وكلمة المرور',
  'Please provide a valid email address.': 'يرجى إدخال بريد إلكتروني صحيح',
  'Server error processing authentication request.': 'حدث خطأ في الخادم، يرجى المحاولة لاحقاً',
  'You are not authorized to perform this action.': 'ليس لديك صلاحية لتنفيذ هذا الإجراء',
  'Not authorized, no token provided.': 'انتهت الجلسة، يرجى تسجيل الدخول من جديد',
  'Session expired, please sign in again.': 'انتهت الجلسة، يرجى تسجيل الدخول من جديد',
};

export function arMessage(message?: string, fallback = 'حدث خطأ، يرجى المحاولة مرة أخرى'): string {
  if (!message) return fallback;
  return ADMIN_MESSAGES[message] || message;
}
