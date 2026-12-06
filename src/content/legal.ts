import type { Locale } from "@/lib/i18n/config";

export const legalDocs = ["privacy", "terms", "disclaimer", "cookies"] as const;
export type LegalDoc = (typeof legalDocs)[number];

/**
 * TEMPLATES ONLY. Written with PIPEDA, CASL and general Canadian insurance-intermediary
 * practice in mind, but they are NOT legal advice. Dina Griman and a qualified legal
 * professional must review them (including the agency/MGA name, licence details,
 * privacy officer, and data-hosting locations) before the website is published.
 * Placeholders are in [square brackets].
 */
export const LEGAL_UPDATED = "2026-12-06";

export const legal: Record<Locale, Record<LegalDoc, string>> = {
  en: {
    privacy: `## Who we are
This website is operated by Dina Griman, Licensed Insurance Broker, Winnipeg, Manitoba ("we", "us"). [Agency / MGA name and address, if applicable.] Our Privacy Officer can be reached at [privacy email] or [phone].

## What we collect
- **Information you provide**: name, phone number, email, province, the type of insurance you are interested in, preferred language and contact method, consultation details, and any message you choose to send.
- **Travel / visitors / Super Visa requests**: number of travellers, ages, travel dates and destination.
- **Technical information**: a hashed (non-reversible) form of your IP address used only for spam and abuse prevention, and — only with your consent — analytics data collected by Google Analytics.

We do **not** ask for your Social Insurance Number, passport details, banking information or detailed medical information through this website. Please do not include them in messages. Information needed for an insurance application is collected separately, securely, and only when required.

## Why we use it
To respond to your request, prepare insurance options, schedule and remind you about consultations, keep records required for our professional obligations, and improve our website. We do not sell your personal information.

## Consent
By submitting a form and checking the consent box you agree that we may contact you about your request by the methods you selected. You may withdraw consent at any time by contacting us or using the unsubscribe link in our emails. (CASL)

## Sharing
We share personal information only as needed to serve you: with insurance companies and intermediaries you ask us to obtain quotes or coverage from, with service providers that host or process data on our behalf (for example our database, email and calendar providers), and where required by law or by our regulators. Some providers may store data outside Canada (for example in the United States); such data may be subject to the laws of that country. [List providers and locations.]

## Security
Data is transmitted over HTTPS, stored in an access-controlled database protected by role-based permissions and two-factor authentication for staff, and free-text messages are encrypted. Access is logged.

## Retention
We keep inquiry records for up to [24] months after our last contact unless a longer period is required by law or regulation, after which they are deleted or anonymized.

## Your rights
You may request access to, or correction of, your personal information, and withdraw consent, by contacting our Privacy Officer. If you are not satisfied with our response you may contact the Office of the Privacy Commissioner of Canada.`,
    terms: `## Use of this website
By using this website you agree to these Terms. The content is provided for general information about insurance products and services offered by Dina Griman, Licensed Insurance Broker.

## No advice or offer
Nothing on this website is financial, legal, tax or insurance advice, or an offer of insurance. Insurance coverage is subject to application, underwriting, and the terms and conditions of the policy issued by the insurer.

## Calculators and estimates
Calculator results are preliminary educational estimates based on the information you enter and simplified assumptions. They are not quotes and should not be relied on as a recommendation.

## Licensing
Insurance services are provided only in provinces where Dina Griman is licensed. [Licence details.]

## Links
Links to third-party websites (for example government websites and social networks) are provided for convenience. We are not responsible for their content.

## Intellectual property
Text, design and images on this website may not be copied without permission.

## Limitation of liability
To the extent permitted by law, we are not liable for any loss arising from the use of this website or reliance on its content.

## Governing law
These Terms are governed by the laws of Manitoba and the federal laws of Canada applicable there.`,
    disclaimer: `The information on this website is general in nature and is provided for educational purposes only. It is not financial, legal, tax or insurance advice.

- Insurance products, features and availability vary by insurer and province and may change without notice.
- Approval of an application, policy terms, premiums and claim payments are determined by the insurance company. **Nothing on this website guarantees approval, a specific price or the payment of a claim.**
- Descriptions of government programs (for example the Super Visa) summarize information available at the time of writing. Always confirm current requirements on official Government of Canada websites.
- Calculator results are estimates only.

Please speak with Dina Griman before making any insurance decision.`,
    cookies: `## Essential cookies
We use a small number of cookies required for the website to work, such as remembering your language choice and your cookie preferences. Staff who sign in to the administration area also receive secure session cookies.

## Analytics cookies (optional)
With your consent, we use Google Analytics 4 to understand how visitors use the website. Analytics cookies are not set until you accept them, and you can change your choice at any time using the "Cookie settings" link in the footer.

## Third-party content
Some optional content, such as Facebook posts, Google Maps or embedded videos, is loaded from third parties only when you choose to view it and may set the provider's own cookies.`,
  },
  ru: {
    privacy: `## Кто мы
Этот сайт принадлежит Дине Гриман, лицензированному страховому брокеру, Виннипег, Манитоба («мы»). [Название агентства / MGA и адрес, если применимо.] Ответственный за защиту персональных данных: [email] или [телефон].

## Какие данные мы собираем
- **Данные, которые вы предоставляете**: имя, телефон, email, провинция, интересующий вид страхования, язык и способ связи, данные о консультации и ваше сообщение.
- **Запросы по путешествиям, гостям и Super Visa**: количество путешественников, возраст, даты поездки и направление.
- **Технические данные**: хешированная (необратимая) форма IP-адреса — только для защиты от спама и злоупотреблений, и — только с вашего согласия — аналитические данные Google Analytics.

Через сайт мы **не** запрашиваем номер SIN, паспортные и банковские данные или подробную медицинскую информацию. Пожалуйста, не указывайте их в сообщениях. Сведения для страхового заявления собираются отдельно, безопасно и только при необходимости.

## Зачем мы их используем
Чтобы ответить на запрос, подготовить варианты страхования, назначить консультацию и напомнить о ней, вести записи согласно профессиональным обязательствам и улучшать сайт. Мы не продаём персональные данные.

## Согласие
Отправляя форму и отмечая согласие, вы разрешаете связаться с вами выбранными способами по поводу вашего запроса. Вы можете отозвать согласие в любое время, связавшись с нами или по ссылке отписки в письмах (CASL).

## Передача данных
Мы передаём данные только для обслуживания: страховым компаниям и посредникам, у которых вы просите получить расчёт или покрытие; поставщикам услуг, которые хранят или обрабатывают данные от нашего имени (база данных, email, календарь); а также если этого требует закон или регулятор. Некоторые поставщики могут хранить данные за пределами Канады (например, в США), где на них распространяется местное законодательство. [Перечень поставщиков и стран.]

## Безопасность
Данные передаются по HTTPS и хранятся в базе данных с разграничением прав доступа и двухфакторной аутентификацией сотрудников; текстовые сообщения шифруются; доступ фиксируется в журнале.

## Срок хранения
Записи о запросах хранятся до [24] месяцев после последнего контакта, если закон или регулятор не требует большего срока, после чего удаляются или обезличиваются.

## Ваши права
Вы можете запросить доступ к своим данным или их исправление, а также отозвать согласие, обратившись к ответственному за защиту данных. Если ответ вас не устроит, вы можете обратиться в Офис комиссара по защите частной жизни Канады.`,
    terms: `## Использование сайта
Пользуясь сайтом, вы соглашаетесь с этими условиями. Материалы сайта носят общий информационный характер о страховых продуктах и услугах Дины Гриман, лицензированного страхового брокера.

## Не является консультацией или офертой
Ничто на сайте не является финансовой, юридической, налоговой или страховой консультацией либо предложением страхования. Покрытие предоставляется после заявления, андеррайтинга и на условиях полиса страховой компании.

## Калькуляторы
Результаты калькулятора — предварительные ознакомительные оценки на основе введённых данных и упрощённых допущений. Это не расчёт стоимости и не рекомендация.

## Лицензирование
Страховые услуги оказываются только в провинциях, где у Дины Гриман есть лицензия. [Данные лицензий.]

## Ссылки
Ссылки на сторонние сайты (например, государственные сайты и соцсети) приводятся для удобства. Мы не отвечаем за их содержание.

## Интеллектуальная собственность
Тексты, дизайн и изображения сайта нельзя копировать без разрешения.

## Ограничение ответственности
В пределах, допустимых законом, мы не несём ответственности за убытки, связанные с использованием сайта или его материалов.

## Применимое право
Условия регулируются законодательством Манитобы и применимыми федеральными законами Канады.`,
    disclaimer: `Информация на сайте носит общий и ознакомительный характер и не является финансовой, юридической, налоговой или страховой консультацией.

- Страховые продукты, их условия и доступность зависят от страховой компании и провинции и могут меняться без уведомления.
- Одобрение заявления, условия полиса, стоимость и выплаты определяет страховая компания. **Ничто на сайте не гарантирует одобрение, определённую цену или страховую выплату.**
- Описание государственных программ (например, Super Visa) отражает информацию на момент подготовки текста. Всегда проверяйте актуальные требования на официальных сайтах правительства Канады.
- Результаты калькулятора являются оценочными.

Перед принятием решения о страховании проконсультируйтесь с Диной Гриман.`,
    cookies: `## Необходимые cookie
Мы используем небольшое количество cookie, необходимых для работы сайта, например для запоминания языка и ваших настроек cookie. Сотрудники, входящие в панель администратора, также получают защищённые сессионные cookie.

## Аналитические cookie (по желанию)
С вашего согласия мы используем Google Analytics 4, чтобы понимать, как посетители пользуются сайтом. Аналитические cookie не устанавливаются, пока вы их не разрешите; изменить выбор можно в любой момент по ссылке «Настройки cookie» внизу страницы.

## Сторонний контент
Некоторый дополнительный контент — публикации Facebook, Google Maps, видео — загружается со сторонних сайтов только когда вы решите его посмотреть, и может устанавливать cookie этих сервисов.`,
  },
  he: {
    privacy: `## מי אנחנו
אתר זה מופעל על ידי דינה גרימן, ברוקרית ביטוח מורשית, ויניפג, מניטובה ("אנחנו"). [שם הסוכנות / MGA וכתובת, אם רלוונטי.] ניתן לפנות לממונה על הפרטיות בכתובת [אימייל] או בטלפון [טלפון].

## איזה מידע אנו אוספים
- **מידע שאתם מוסרים**: שם, טלפון, אימייל, מחוז, סוג הביטוח, שפה ודרך התקשרות מועדפות, פרטי פגישת ייעוץ, וכל הודעה שתבחרו לשלוח.
- **בקשות לנסיעות, מבקרים ו-Super Visa**: מספר נוסעים, גילאים, תאריכים ויעד.
- **מידע טכני**: צורה מוצפנת חד-כיוונית (hash) של כתובת ה-IP, לצורך מניעת ספאם וניצול לרעה בלבד, ו — רק בהסכמתכם — נתוני ניתוח של Google Analytics.

איננו מבקשים באתר מספר SIN, פרטי דרכון, פרטי בנק או מידע רפואי מפורט. נא לא לכלול אותם בהודעות. מידע הנדרש לבקשת ביטוח נאסף בנפרד, באופן מאובטח ורק כשנדרש.

## לשם מה אנו משתמשים במידע
כדי להשיב לבקשתכם, להכין אפשרויות ביטוח, לקבוע פגישות ולהזכיר עליהן, לנהל רשומות הנדרשות לפי חובותינו המקצועיות ולשפר את האתר. איננו מוכרים מידע אישי.

## הסכמה
בשליחת טופס וסימון תיבת ההסכמה אתם מאשרים שניצור איתכם קשר בדרכים שבחרתם בנוגע לבקשתכם. ניתן לבטל את ההסכמה בכל עת בפנייה אלינו או בקישור להסרה במיילים (CASL).

## שיתוף מידע
אנו משתפים מידע רק לצורך מתן השירות: עם חברות ביטוח ומתווכים שמהם ביקשתם הצעה או כיסוי, עם ספקי שירות המאחסנים או מעבדים מידע עבורנו (מסד נתונים, אימייל, יומן), וכאשר הדבר נדרש בחוק או על ידי הרגולטורים. חלק מהספקים עשויים לאחסן מידע מחוץ לקנדה (למשל בארצות הברית), והמידע עשוי להיות כפוף לחוקי אותה מדינה. [רשימת ספקים ומיקומים.]

## אבטחה
המידע מועבר ב-HTTPS ונשמר במסד נתונים עם הרשאות לפי תפקיד ואימות דו-שלבי לצוות; הודעות טקסט מוצפנות; הגישה מתועדת.

## שמירת מידע
רשומות פניות נשמרות עד [24] חודשים לאחר הקשר האחרון, אלא אם נדרשת תקופה ארוכה יותר בחוק, ולאחר מכן נמחקות או עוברות התממה.

## הזכויות שלכם
ניתן לבקש גישה למידע האישי או תיקונו, ולבטל הסכמה, בפנייה לממונה על הפרטיות. אם אינכם מרוצים מהמענה, ניתן לפנות למשרד נציב הפרטיות של קנדה.`,
    terms: `## שימוש באתר
השימוש באתר מהווה הסכמה לתנאים אלה. התוכן נועד למידע כללי על מוצרי ושירותי הביטוח של דינה גרימן, ברוקרית ביטוח מורשית.

## אין ייעוץ או הצעה
דבר באתר אינו מהווה ייעוץ פיננסי, משפטי, מיסויי או ביטוחי, או הצעת ביטוח. הכיסוי כפוף לבקשה, לחיתום ולתנאי הפוליסה שמנפיקה חברת הביטוח.

## מחשבונים והערכות
תוצאות המחשבון הן הערכות ראשוניות לצורכי מידע, על סמך הנתונים שהוזנו והנחות פשוטות. הן אינן הצעת מחיר או המלצה.

## רישוי
שירותי ביטוח ניתנים רק במחוזות שבהם לדינה גרימן יש רישיון. [פרטי רישיון.]

## קישורים
קישורים לאתרים חיצוניים (כגון אתרי ממשלה ורשתות חברתיות) ניתנים לנוחות בלבד. איננו אחראים לתוכנם.

## קניין רוחני
אין להעתיק טקסטים, עיצוב ותמונות מהאתר ללא רשות.

## הגבלת אחריות
במידה המותרת בחוק, איננו אחראים לכל נזק הנובע מהשימוש באתר או מהסתמכות על תוכנו.

## דין חל
על תנאים אלה חלים חוקי מניטובה והחוקים הפדרליים של קנדה החלים בה.`,
    disclaimer: `המידע באתר הוא כללי ונועד למטרות מידע בלבד. אין בו ייעוץ פיננסי, משפטי, מיסויי או ביטוחי.

- מוצרי ביטוח, מאפייניהם וזמינותם משתנים בין חברות ומחוזות ועשויים להשתנות ללא הודעה.
- אישור בקשה, תנאי הפוליסה, הפרמיה ותשלום תביעות נקבעים על ידי חברת הביטוח. **דבר באתר אינו מבטיח אישור, מחיר מסוים או תשלום תביעה.**
- תיאורי תוכניות ממשלתיות (כגון Super Visa) מסכמים מידע הזמין במועד הכתיבה. יש לאמת תמיד את הדרישות העדכניות באתרים הרשמיים של ממשלת קנדה.
- תוצאות המחשבון הן הערכה בלבד.

נא להתייעץ עם דינה גרימן לפני כל החלטה בנושא ביטוח.`,
    cookies: `## עוגיות חיוניות
אנו משתמשים במספר קטן של עוגיות הנדרשות לפעולת האתר, למשל לזכירת השפה והעדפות העוגיות. אנשי צוות המתחברים לממשק הניהול מקבלים גם עוגיות הפעלה מאובטחות.

## עוגיות ניתוח (אופציונלי)
בהסכמתכם אנו משתמשים ב-Google Analytics 4 כדי להבין כיצד מבקרים משתמשים באתר. עוגיות הניתוח אינן נשמרות עד שתאשרו אותן, וניתן לשנות את הבחירה בכל עת בקישור "הגדרות עוגיות" בתחתית העמוד.

## תוכן צד שלישי
תוכן אופציונלי מסוים, כגון פוסטים מפייסבוק, Google Maps או סרטונים, נטען מצד שלישי רק כאשר תבחרו להציגו, ועשוי ליצור עוגיות של הספק.`,
  },
};
