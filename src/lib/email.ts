import "server-only";
import { Resend } from "resend";
import { env, features } from "@/lib/env";
import type { Locale } from "@/lib/i18n/config";

type Attachment = { filename: string; content: string; contentType?: string };

let resend: Resend | null = null;

/** Returns true only if the email provider accepted the message. */
export async function sendEmail(opts: { to: string | string[]; subject: string; html: string; text: string; replyTo?: string; attachments?: Attachment[] }): Promise<boolean> {
  if (!features.email) return false;
  resend ??= new Resend(env.resendKey);
  try {
    const { error } = await resend.emails.send({
      from: env.emailFrom,
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text,
      replyTo: opts.replyTo,
      attachments: opts.attachments?.map((a) => ({ filename: a.filename, content: Buffer.from(a.content).toString("base64"), contentType: a.contentType })),
    });
    if (error) { console.error("email error", error.message); return false; }
    return true;
  } catch (e) {
    console.error("email exception", (e as Error).message);
    return false;
  }
}

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Branded, accessible email layout (inline styles for email clients). */
export function layout(locale: Locale, title: string, bodyHtml: string) {
  const dir = locale === "he" ? "rtl" : "ltr";
  return `<!doctype html><html lang="${locale}" dir="${dir}"><body style="margin:0;background:#F5F7FA;font-family:Arial,Helvetica,sans-serif;color:#10243A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F5F7FA;padding:24px 0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#10243A;padding:24px 32px;color:#fff;font-size:20px;font-family:Georgia,serif"><span style="display:inline-block;background:#C5A46D;color:#10243A;border-radius:8px;padding:4px 8px;font-weight:bold;margin-${dir === "rtl" ? "left" : "right"}:10px">DG</span>Dina Griman</td></tr>
<tr><td style="padding:32px;font-size:15px;line-height:1.6;text-align:${dir === "rtl" ? "right" : "left"}"><h1 style="font-family:Georgia,serif;font-size:22px;margin:0 0 16px;color:#10243A">${esc(title)}</h1>${bodyHtml}</td></tr>
<tr><td style="padding:20px 32px;background:#F5F7FA;font-size:12px;color:#51627A;text-align:${dir === "rtl" ? "right" : "left"}">${esc(T[locale].footer)}</td></tr>
</table></td></tr></table></body></html>`;
}

export const T: Record<Locale, {
  footer: string; leadSubject: string; leadTitle: string; leadBody: string;
  bookSubject: string; bookTitle: string; bookBody: string; when: string; format: string; manage: string;
  remindSubject: string; remindTitle: string; remindBody: string;
  cancelSubject: string; cancelTitle: string; cancelBody: string;
  reschedSubject: string;
}> = {
  en: {
    footer: "Dina Griman — Licensed Insurance Broker · Winnipeg, Manitoba. You received this email because you contacted us through dinagriman.ca. This message is not an offer or guarantee of insurance.",
    leadSubject: "We received your request — Dina Griman",
    leadTitle: "Thank you for your request",
    leadBody: "Hello {name},<br><br>Your request has been received. Dina will contact you personally to discuss your options. Please do not reply with your SIN, passport, banking or detailed medical information.",
    bookSubject: "Your consultation is confirmed — Dina Griman",
    bookTitle: "Your consultation is confirmed",
    bookBody: "Hello {name},<br><br>Thank you for booking a consultation.",
    when: "Date and time", format: "Format", manage: "Reschedule or cancel",
    remindSubject: "Reminder: your consultation with Dina Griman",
    remindTitle: "Consultation reminder",
    remindBody: "Hello {name},<br><br>This is a friendly reminder about your upcoming consultation.",
    cancelSubject: "Your consultation has been cancelled",
    cancelTitle: "Consultation cancelled",
    cancelBody: "Hello {name},<br><br>Your consultation has been cancelled. You are welcome to book a new time at any moment.",
    reschedSubject: "Your consultation has been rescheduled — Dina Griman",
  },
  ru: {
    footer: "Дина Гриман — лицензированный страховой брокер · Виннипег, Манитоба. Вы получили это письмо, потому что обратились к нам через dinagriman.ca. Письмо не является предложением или гарантией страхования.",
    leadSubject: "Ваш запрос получен — Дина Гриман",
    leadTitle: "Спасибо за ваш запрос",
    leadBody: "Здравствуйте, {name}!<br><br>Ваш запрос получен. Дина свяжется с вами лично, чтобы обсудить варианты. Пожалуйста, не присылайте в ответ номер SIN, паспортные, банковские данные или подробную медицинскую информацию.",
    bookSubject: "Ваша консультация подтверждена — Дина Гриман",
    bookTitle: "Консультация подтверждена",
    bookBody: "Здравствуйте, {name}!<br><br>Спасибо за запись на консультацию.",
    when: "Дата и время", format: "Формат", manage: "Перенести или отменить",
    remindSubject: "Напоминание о консультации с Диной Гриман",
    remindTitle: "Напоминание о консультации",
    remindBody: "Здравствуйте, {name}!<br><br>Напоминаем о предстоящей консультации.",
    cancelSubject: "Консультация отменена",
    cancelTitle: "Консультация отменена",
    cancelBody: "Здравствуйте, {name}!<br><br>Ваша консультация отменена. Вы можете записаться на новое время в любой момент.",
    reschedSubject: "Консультация перенесена — Дина Гриман",
  },
  he: {
    footer: "דינה גרימן — סוכנת ביטוח מורשית · ויניפג, מניטובה. קיבלתם הודעה זו כי פניתם אלינו דרך dinagriman.ca. הודעה זו אינה הצעה או התחייבות לביטוח.",
    leadSubject: "קיבלנו את בקשתכם — דינה גרימן",
    leadTitle: "תודה על פנייתכם",
    leadBody: "שלום {name},<br><br>הבקשה שלכם התקבלה. דינה תיצור איתכם קשר באופן אישי כדי לדון באפשרויות. נא לא לשלוח בתגובה מספר SIN, פרטי דרכון, פרטי בנק או מידע רפואי מפורט.",
    bookSubject: "הפגישה שלכם אושרה — דינה גרימן",
    bookTitle: "הפגישה אושרה",
    bookBody: "שלום {name},<br><br>תודה שקבעתם פגישת ייעוץ.",
    when: "תאריך ושעה", format: "אופן הפגישה", manage: "שינוי מועד או ביטול",
    remindSubject: "תזכורת: פגישת ייעוץ עם דינה גרימן",
    remindTitle: "תזכורת לפגישה",
    remindBody: "שלום {name},<br><br>זוהי תזכורת לפגישת הייעוץ הקרובה.",
    cancelSubject: "הפגישה בוטלה",
    cancelTitle: "הפגישה בוטלה",
    cancelBody: "שלום {name},<br><br>הפגישה שלכם בוטלה. אפשר לקבוע מועד חדש בכל עת.",
    reschedSubject: "מועד הפגישה שונה — דינה גרימן",
  },
};

export const fill = (s: string, name: string) => s.replace("{name}", esc(name));
export const stripTags = (s: string) => s.replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "");
