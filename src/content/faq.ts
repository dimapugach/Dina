import type { Locale } from "@/lib/i18n/config";

/**
 * General FAQ. The previous website's FAQ (dinagriman.ca/faq) could not be retrieved
 * (the site currently serves an invalid SSL certificate), so these questions were written
 * from general Canadian insurance practice. Dina should review them and add the original
 * FAQ wording (Admin → Translations can override any text; new items can be added here).
 */
export type FaqItem = { category: "general" | "life" | "health" | "travel"; q: string; a: string };

export const faq: Record<Locale, FaqItem[]> = {
  en: [
    { category: "general", q: "What does an insurance broker do?", a: "A broker helps you understand your needs, explains the types of coverage available and helps you apply with suitable insurers. The decision to approve an application and the final premium are always made by the insurance company." },
    { category: "general", q: "Does it cost anything to speak with Dina?", a: "An initial consultation is free and without obligation. Insurance brokers are generally compensated by insurers through commissions; Dina will be happy to explain how this works." },
    { category: "general", q: "In which provinces can Dina help me?", a: "Dina serves clients in Manitoba, Saskatchewan, Alberta, British Columbia, Ontario, New Brunswick and Nova Scotia." },
    { category: "general", q: "Can I get a consultation in Russian or Hebrew?", a: "Yes. Consultations are available in English, Russian and Hebrew — choose your preferred language when you book or send a request." },
    { category: "general", q: "Why doesn't the website show prices?", a: "Insurance premiums depend on many personal factors — age, health, coverage amount, deductible and the insurer — so accurate prices can only be prepared for you individually." },
    { category: "life", q: "What's the difference between term and permanent life insurance?", a: "Term insurance covers a set period (such as 10, 20 or 30 years) and is usually more affordable. Permanent insurance can last your whole life and may build cash value." },
    { category: "life", q: "Should I choose bank mortgage insurance or personal life insurance?", a: "Individually owned life insurance is portable, you choose the beneficiary, and the coverage amount doesn't decrease with your mortgage balance. Read our article on life vs. mortgage insurance or book a consultation to compare." },
    { category: "health", q: "I lost my workplace benefits. What can I do?", a: "Individual health and dental plans and conversion plans may be available. Some must be applied for within a limited time after your group coverage ends, so it's best to ask early." },
    { category: "travel", q: "My parents are coming to visit. Do they need insurance?", a: "Visitors are not covered by provincial health plans, and emergency care in Canada can be very expensive. Visitors to Canada insurance is strongly recommended; Super Visa applicants must have insurance that meets government requirements." },
    { category: "travel", q: "What should I know about pre-existing conditions on travel insurance?", a: "Most travel and visitors policies cover pre-existing conditions only if they have been stable for a period defined in the policy. Answer all medical questions accurately — incorrect answers can void coverage." },
  ],
  ru: [
    { category: "general", q: "Чем занимается страховой брокер?", a: "Брокер помогает определить ваши потребности, объясняет виды страхования и помогает подать заявление в подходящие страховые компании. Решение об одобрении заявления и окончательную стоимость всегда определяет страховая компания." },
    { category: "general", q: "Платная ли консультация у Дины?", a: "Первая консультация бесплатная и ни к чему не обязывает. Страховые брокеры, как правило, получают комиссионное вознаграждение от страховых компаний; Дина с удовольствием объяснит, как это работает." },
    { category: "general", q: "В каких провинциях Дина может помочь?", a: "Дина обслуживает клиентов в Манитобе, Саскачеване, Альберте, Британской Колумбии, Онтарио, Нью-Брансуике и Новой Шотландии." },
    { category: "general", q: "Можно ли получить консультацию на русском или иврите?", a: "Да. Консультации проводятся на английском, русском и иврите — выберите удобный язык при записи или отправке запроса." },
    { category: "general", q: "Почему на сайте нет цен?", a: "Стоимость страхования зависит от многих личных факторов — возраста, здоровья, суммы покрытия, франшизы и страховой компании, — поэтому точные цены готовятся индивидуально." },
    { category: "life", q: "Чем срочное страхование жизни отличается от пожизненного?", a: "Срочное страхование действует определённый срок (например, 10, 20 или 30 лет) и обычно дешевле. Пожизненное может действовать всю жизнь и накапливать денежную стоимость." },
    { category: "life", q: "Что выбрать: страховку ипотеки от банка или личное страхование жизни?", a: "Личный полис можно сохранить при смене банка, вы сами выбираете выгодоприобретателя, а сумма покрытия не уменьшается вместе с остатком ипотеки. Прочитайте нашу статью или запишитесь на консультацию." },
    { category: "health", q: "Я потерял(а) льготы от работодателя. Что делать?", a: "Могут быть доступны индивидуальные медицинские и стоматологические планы, а также планы перехода. На некоторые нужно подать заявление в ограниченный срок после окончания группового покрытия, поэтому лучше обратиться заранее." },
    { category: "travel", q: "К нам приезжают родители. Нужна ли им страховка?", a: "Гости не покрываются провинциальными программами, а экстренная помощь в Канаде может быть очень дорогой. Страховка Visitors to Canada настоятельно рекомендуется; заявителям на Super Visa требуется страховка, отвечающая требованиям правительства." },
    { category: "travel", q: "Что важно знать о хронических заболеваниях в страховке для путешествий?", a: "Большинство полисов покрывают ранее существовавшие заболевания, только если они были стабильны в течение срока, указанного в полисе. Отвечайте на медицинские вопросы точно — неверные ответы могут аннулировать покрытие." },
  ],
  he: [
    { category: "general", q: "מה עושה ברוקר ביטוח?", a: "ברוקר עוזר לכם להבין את הצרכים, מסביר את סוגי הכיסוי הקיימים ומסייע להגיש בקשה לחברות ביטוח מתאימות. ההחלטה על אישור הבקשה והפרמיה הסופית נקבעות תמיד על ידי חברת הביטוח." },
    { category: "general", q: "האם הפגישה עם דינה עולה כסף?", a: "פגישת הייעוץ הראשונה חינם וללא התחייבות. ברוקרים מתוגמלים בדרך כלל על ידי חברות הביטוח באמצעות עמלות; דינה תשמח להסביר איך זה עובד." },
    { category: "general", q: "באילו מחוזות דינה יכולה לעזור?", a: "דינה משרתת לקוחות במניטובה, ססקצ'ואן, אלברטה, קולומביה הבריטית, אונטריו, ניו ברנזוויק ונובה סקוטיה." },
    { category: "general", q: "אפשר לקבל ייעוץ בעברית או ברוסית?", a: "כן. הייעוץ זמין בעברית, באנגלית וברוסית — בחרו את השפה המועדפת בעת קביעת פגישה או שליחת בקשה." },
    { category: "general", q: "למה האתר לא מציג מחירים?", a: "הפרמיה תלויה בגורמים אישיים רבים — גיל, בריאות, סכום הכיסוי, השתתפות עצמית וחברת הביטוח — ולכן מחיר מדויק מוכן עבורכם באופן אישי." },
    { category: "life", q: "מה ההבדל בין ביטוח חיים לתקופה לביטוח לכל החיים?", a: "ביטוח לתקופה מכסה תקופה מוגדרת (כמו 10, 20 או 30 שנה) והוא בדרך כלל זול יותר. ביטוח לכל החיים יכול להימשך כל החיים ועשוי לצבור ערך פדיון." },
    { category: "life", q: "ביטוח משכנתא של הבנק או ביטוח חיים אישי?", a: "פוליסה אישית נשארת איתכם גם אם מחליפים בנק, אתם בוחרים את המוטב, וסכום הכיסוי לא יורד יחד עם יתרת המשכנתא. קראו את המאמר שלנו או קבעו פגישת ייעוץ." },
    { category: "health", q: "איבדתי את ההטבות ממקום העבודה. מה עושים?", a: "ייתכן שיש תוכניות בריאות ושיניים אישיות ותוכניות המרה. לחלקן יש להגיש בקשה בתוך זמן מוגבל לאחר סיום הכיסוי הקבוצתי, ולכן כדאי לפנות מוקדם." },
    { category: "travel", q: "ההורים שלי מגיעים לביקור. הם צריכים ביטוח?", a: "מבקרים אינם מכוסים בתוכניות המחוזיות, וטיפול חירום בקנדה עלול להיות יקר מאוד. מומלץ מאוד ביטוח Visitors to Canada; מגישי בקשה ל-Super Visa חייבים ביטוח העומד בדרישות הממשלה." },
    { category: "travel", q: "מה חשוב לדעת על מצבים רפואיים קודמים בביטוח נסיעות?", a: "רוב הפוליסות מכסות מצבים קודמים רק אם היו יציבים בתקופה שהוגדרה בפוליסה. ענו על השאלות הרפואיות במדויק — תשובות שגויות עלולות לבטל את הכיסוי." },
  ],
};
