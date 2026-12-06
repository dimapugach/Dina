import type { Locale } from "@/lib/i18n/config";

export type BlogCategory = "guides" | "life" | "health" | "travel" | "immigration" | "news" | "tips" | "video";
export type BlogPost = {
  slug: string;
  locale: Locale;
  title: string;
  excerpt: string;
  body: string; // Markdown
  category: BlogCategory;
  publishedAt: string | null;
  updatedAt?: string | null;
  coverUrl?: string | null;
  videoUrl?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  legalReviewed: boolean;
};

type Draft = { slug: string; category: BlogCategory; t: Record<Locale, { title: string; excerpt: string; body: string }> };

/**
 * Starter articles. They are DRAFTS: `npm run seed` imports them into the database with
 * status "draft"; Dina (and a qualified reviewer for legal/insurance requirements) must
 * review, edit and publish them in Admin → Blog. Without a database they are shown with a
 * visible "draft" notice so the design can be evaluated.
 */
const drafts: Draft[] = [
  {
    slug: "how-much-life-insurance-do-i-need",
    category: "life",
    t: {
      en: {
        title: "How Much Life Insurance Do I Need?",
        excerpt: "A simple, practical way to estimate how much coverage your family might need — and what to consider beyond the numbers.",
        body: `Choosing a coverage amount is one of the most important decisions when buying life insurance. Too little may leave your family short; too much may stretch your budget.

## Start with what your family would need

A common approach is to add up:

- **Income replacement** — how many years of your income your family would need while they adjust, until children are independent, or until a spouse retires.
- **Debts** — your mortgage balance, car loans, lines of credit and credit cards.
- **Future goals** — for example, children's education.
- **Final expenses** — funeral and estate costs.

Then subtract what is already in place: existing life insurance (including group coverage at work) and savings your family could use.

## Try the calculator

Our [life insurance needs calculator](/en/calculator) uses this approach to give a quick preliminary estimate. It is a starting point, not a recommendation.

## What the numbers don't show

- **Group coverage can end** when you change jobs.
- **Your needs change** as your mortgage shrinks and your children grow.
- **Type matters** — term coverage is usually more affordable for temporary needs, while permanent coverage suits lifelong needs such as estate planning.

## Next step

A short consultation can turn an estimate into a plan that fits your family and your budget. [Book a consultation](/en/book) or [request a quote](/en/quote).`,
      },
      ru: {
        title: "Какая сумма страхования жизни мне нужна?",
        excerpt: "Простой и практичный способ оценить, какая сумма покрытия может понадобиться вашей семье, — и что учесть помимо цифр.",
        body: `Выбор страховой суммы — одно из самых важных решений при покупке страхования жизни. Слишком маленькая сумма может оставить семью без достаточной поддержки, слишком большая — нагрузить бюджет.

## Начните с потребностей семьи

Обычно складывают:

- **Замену дохода** — сколько лет вашего дохода понадобится семье, чтобы адаптироваться, пока дети не станут самостоятельными или пока супруг(а) не выйдет на пенсию.
- **Долги** — остаток ипотеки, автокредиты, кредитные линии и карты.
- **Будущие цели** — например, образование детей.
- **Прочие расходы** — похороны и оформление наследства.

Затем вычитают то, что уже есть: имеющееся страхование жизни (включая групповое на работе) и сбережения, которыми может воспользоваться семья.

## Воспользуйтесь калькулятором

Наш [калькулятор страхования жизни](/ru/calculator) использует этот подход и даёт быструю предварительную оценку. Это отправная точка, а не рекомендация.

## Чего не видно в цифрах

- **Групповая страховка может закончиться** при смене работы.
- **Потребности меняются**: ипотека уменьшается, дети растут.
- **Важен вид полиса**: срочное страхование обычно дешевле для временных потребностей, пожизненное подходит для долгосрочных целей, например планирования наследства.

## Следующий шаг

Короткая консультация поможет превратить оценку в план, подходящий вашей семье и бюджету. [Запишитесь на консультацию](/ru/book) или [запросите расчёт](/ru/quote).`,
      },
      he: {
        title: "כמה ביטוח חיים אני צריך/ה?",
        excerpt: "דרך פשוטה ומעשית להעריך כמה כיסוי המשפחה שלכם עשויה להצטרך — ומה לשקול מעבר למספרים.",
        body: `בחירת סכום הכיסוי היא אחת ההחלטות החשובות ביותר ברכישת ביטוח חיים. סכום נמוך מדי עלול להשאיר את המשפחה ללא מספיק תמיכה; סכום גבוה מדי עלול להכביד על התקציב.

## להתחיל ממה שהמשפחה תצטרך

גישה מקובלת היא לחבר:

- **תחליף הכנסה** — כמה שנות הכנסה המשפחה תצטרך כדי להסתגל, עד שהילדים יהיו עצמאיים או עד שבן/בת הזוג יפרשו.
- **חובות** — יתרת המשכנתא, הלוואות רכב, מסגרות אשראי וכרטיסי אשראי.
- **מטרות עתידיות** — למשל לימודי הילדים.
- **הוצאות אחרונות** — לוויה ועלויות עיזבון.

ואז להפחית את מה שכבר קיים: ביטוח חיים קיים (כולל ביטוח קבוצתי בעבודה) וחסכונות שהמשפחה תוכל להשתמש בהם.

## נסו את המחשבון

[מחשבון הצורך בביטוח חיים](/he/calculator) שלנו משתמש בגישה זו ונותן הערכה ראשונית מהירה. זו נקודת התחלה, לא המלצה.

## מה המספרים לא מראים

- **ביטוח קבוצתי עשוי להסתיים** כשמחליפים עבודה.
- **הצרכים משתנים** — המשכנתא קטנה והילדים גדלים.
- **הסוג חשוב** — ביטוח לתקופה זול בדרך כלל לצרכים זמניים, וביטוח לכל החיים מתאים לצרכים ארוכי טווח כמו תכנון עיזבון.

## הצעד הבא

פגישת ייעוץ קצרה תהפוך את ההערכה לתוכנית שמתאימה למשפחה ולתקציב. [קבעו פגישה](/he/book) או [בקשו הצעה](/he/quote).`,
      },
    },
  },
  {
    slug: "life-insurance-vs-mortgage-insurance",
    category: "life",
    t: {
      en: {
        title: "Life Insurance vs. Mortgage Insurance",
        excerpt: "Your lender may offer mortgage life insurance when you sign. Here's how it compares with owning your own life insurance policy.",
        body: `When you get a mortgage, your lender may offer *mortgage life insurance* (also called creditor insurance). It is convenient — but it works differently from individually owned life insurance.

## How lender mortgage insurance works

- The **lender is the beneficiary** — the benefit pays off the mortgage balance.
- The **coverage usually decreases** as you pay down the mortgage, while premiums often stay the same.
- Coverage is **tied to that lender**; if you switch lenders at renewal you may need to re-apply.
- Some creditor policies assess health **at the time of a claim** (post-claim underwriting).

> Note: this is a general comparison. Terms differ between lenders and insurers — always read your policy.

## How personal life insurance works

- **You own the policy** and choose the beneficiaries.
- Your family decides how to use the money — pay off the mortgage or keep it and use funds for other needs.
- The **coverage amount stays level** for the term.
- The policy **stays with you** if you move or change lenders.
- Health is usually assessed **when you apply**, so you know where you stand.

## Which is right for you?

Many families find personal term life insurance offers more flexibility for a similar budget, but every situation is different. Mortgage insurance from a lender can be an option when health makes other coverage difficult to obtain.

[Book a consultation](/en/book) to compare options for your mortgage and family.`,
      },
      ru: {
        title: "Страхование жизни или страховка ипотеки?",
        excerpt: "Банк может предложить страховку ипотеки при подписании договора. Разбираемся, чем она отличается от личного полиса страхования жизни.",
        body: `При оформлении ипотеки банк может предложить *страховку жизни по ипотеке* (creditor insurance). Это удобно, но работает иначе, чем личный полис страхования жизни.

## Как работает страховка от банка

- **Выгодоприобретатель — банк**: выплата гасит остаток ипотеки.
- **Покрытие обычно уменьшается** по мере выплаты ипотеки, а взносы часто остаются прежними.
- Страховка **привязана к банку**: при смене банка может понадобиться новое заявление.
- В некоторых таких полисах здоровье проверяется **в момент выплаты** (post-claim underwriting).

> Это общее сравнение. Условия разных банков и страховщиков различаются — всегда читайте свой полис.

## Как работает личный полис

- **Полис принадлежит вам**, выгодоприобретателей выбираете вы.
- Семья сама решает, как использовать деньги: погасить ипотеку или направить средства на другие нужды.
- **Сумма покрытия не уменьшается** в течение срока.
- Полис **остаётся с вами** при переезде или смене банка.
- Здоровье обычно оценивается **при подаче заявления**, поэтому вы заранее знаете условия.

## Что выбрать?

Многие семьи находят, что личный срочный полис даёт больше гибкости при сопоставимом бюджете, но каждая ситуация индивидуальна. Страховка от банка может быть вариантом, если по состоянию здоровья другое покрытие получить сложно.

[Запишитесь на консультацию](/ru/book), чтобы сравнить варианты для вашей ипотеки и семьи.`,
      },
      he: {
        title: "ביטוח חיים או ביטוח משכנתא?",
        excerpt: "הבנק עשוי להציע ביטוח חיים למשכנתא בעת החתימה. כך הוא משתווה לפוליסת ביטוח חיים אישית.",
        body: `כשלוקחים משכנתא, הבנק עשוי להציע *ביטוח חיים למשכנתא* (creditor insurance). זה נוח — אבל עובד אחרת מביטוח חיים אישי.

## איך עובד ביטוח המשכנתא של הבנק

- **הבנק הוא המוטב** — התגמול מסלק את יתרת המשכנתא.
- **הכיסוי יורד בדרך כלל** ככל שהמשכנתא נפרעת, בעוד שהפרמיה נשארת לעיתים קרובות זהה.
- הכיסוי **קשור לבנק**; במעבר בנק ייתכן שיהיה צורך בבקשה חדשה.
- בחלק מהפוליסות הבריאות נבדקת **רק בעת התביעה**.

> זוהי השוואה כללית. התנאים משתנים בין בנקים וחברות ביטוח — קראו תמיד את הפוליסה.

## איך עובד ביטוח חיים אישי

- **הפוליסה שלכם** ואתם בוחרים את המוטבים.
- המשפחה מחליטה איך להשתמש בכסף — לסלק את המשכנתא או להשתמש בכספים לצרכים אחרים.
- **סכום הכיסוי קבוע** לאורך התקופה.
- הפוליסה **נשארת איתכם** גם במעבר דירה או בנק.
- הבריאות נבדקת בדרך כלל **בעת הבקשה**, כך שאתם יודעים מראש היכן אתם עומדים.

## מה מתאים לכם?

משפחות רבות מוצאות שביטוח חיים אישי לתקופה מעניק יותר גמישות בתקציב דומה, אך כל מצב שונה. ביטוח מהבנק עשוי להיות אפשרות כאשר מצב בריאותי מקשה על קבלת כיסוי אחר.

[קבעו פגישת ייעוץ](/he/book) כדי להשוות אפשרויות למשכנתא ולמשפחה שלכם.`,
      },
    },
  },
  {
    slug: "understanding-critical-illness-insurance",
    category: "health",
    t: {
      en: {
        title: "Understanding Critical Illness Insurance",
        excerpt: "What critical illness insurance covers, how the lump-sum benefit works and what to check before you buy.",
        body: `A serious illness can affect your finances as much as your health. Critical illness insurance is designed to help with that.

## How it works

If you are diagnosed with a condition covered by your policy and meet its definition, the insurer pays a **one-time lump sum** after a survival period (often 30 days). You can use the money however you need — replacing income, paying bills, private treatment or support for your family.

## What is covered

Policies list specific conditions. Life-threatening cancer, heart attack and stroke are commonly included, and many policies cover a longer list. Some also pay **partial benefits** for certain early-stage conditions.

## What to check before buying

- **Definitions** — each condition has a precise definition in the contract.
- **Waiting periods** — some conditions, such as cancer, often have an initial exclusion period.
- **Exclusions** — pre-existing conditions may be excluded.
- **Term or permanent** — and whether optional return-of-premium benefits fit your budget.

## Critical illness vs. disability insurance

Disability insurance replaces part of your monthly income while you can't work. Critical illness pays a lump sum on diagnosis, whether or not you return to work. Many people consider both.

Have questions? [Request a quote](/en/quote?type=critical-illness-insurance) or [book a consultation](/en/book).`,
      },
      ru: {
        title: "Что нужно знать о страховании от критических заболеваний",
        excerpt: "Что покрывает страховка от критических заболеваний, как работает единовременная выплата и что проверить перед покупкой.",
        body: `Серьёзная болезнь может ударить по финансам не меньше, чем по здоровью. Страхование от критических заболеваний помогает справиться с этим.

## Как это работает

Если вам диагностировали заболевание, указанное в полисе и соответствующее его определению, страховщик после периода выживания (часто 30 дней) выплачивает **единовременную сумму**. Вы используете деньги как нужно: заменить доход, оплатить счета, частное лечение или поддержать семью.

## Что покрывается

В полисе перечислены конкретные заболевания. Обычно это опасные для жизни формы рака, инфаркт и инсульт, а многие полисы содержат более длинный список. Некоторые предусматривают **частичные выплаты** при определённых заболеваниях на ранней стадии.

## Что проверить перед покупкой

- **Определения** — у каждого заболевания точное определение в договоре.
- **Периоды ожидания** — для некоторых заболеваний, например рака, часто действует начальный период исключения.
- **Исключения** — ранее существовавшие заболевания могут быть исключены.
- **Срочный или пожизненный полис** — и подходят ли вашему бюджету дополнительные опции возврата взносов.

## Критические заболевания и нетрудоспособность

Страхование нетрудоспособности заменяет часть ежемесячного дохода, пока вы не можете работать. Страхование от критических заболеваний выплачивает сумму при диагнозе, независимо от того, вернётесь ли вы к работе. Многие рассматривают оба вида.

Есть вопросы? [Запросите расчёт](/ru/quote?type=critical-illness-insurance) или [запишитесь на консультацию](/ru/book).`,
      },
      he: {
        title: "להבין ביטוח מחלות קשות",
        excerpt: "מה ביטוח מחלות קשות מכסה, איך עובד התשלום החד-פעמי ומה לבדוק לפני הרכישה.",
        body: `מחלה קשה עלולה לפגוע בכספים לא פחות מאשר בבריאות. ביטוח מחלות קשות נועד לעזור בכך.

## איך זה עובד

אם אובחנתם במחלה המכוסה בפוליסה ועומדת בהגדרתה, חברת הביטוח משלמת **סכום חד-פעמי** לאחר תקופת הישרדות (לרוב 30 יום). אפשר להשתמש בכסף לפי הצורך — תחליף הכנסה, חשבונות, טיפול פרטי או תמיכה במשפחה.

## מה מכוסה

הפוליסה מפרטת מחלות ספציפיות. בדרך כלל נכללים סרטן מסכן חיים, התקף לב ושבץ, ופוליסות רבות כוללות רשימה ארוכה יותר. חלקן משלמות גם **תגמול חלקי** למצבים מסוימים בשלב מוקדם.

## מה לבדוק לפני הרכישה

- **הגדרות** — לכל מחלה יש הגדרה מדויקת בחוזה.
- **תקופות אכשרה** — למחלות מסוימות, כמו סרטן, יש לעיתים קרובות תקופת החרגה ראשונית.
- **החרגות** — מצבים קודמים עשויים להיות מוחרגים.
- **לתקופה או לכל החיים** — והאם נספחי החזר פרמיה מתאימים לתקציב.

## מחלות קשות לעומת אובדן כושר עבודה

ביטוח אובדן כושר מחליף חלק מההכנסה החודשית כשאי אפשר לעבוד. ביטוח מחלות קשות משלם סכום באבחון, בין אם חוזרים לעבודה ובין אם לא. רבים שוקלים את שניהם.

יש שאלות? [בקשו הצעה](/he/quote?type=critical-illness-insurance) או [קבעו פגישה](/he/book).`,
      },
    },
  },
  {
    slug: "super-visa-insurance-in-canada",
    category: "immigration",
    t: {
      en: {
        title: "Super Visa Insurance in Canada: What Families Need to Know",
        excerpt: "The insurance requirements for the Parent and Grandparent Super Visa, explained — plus practical tips for choosing a policy.",
        body: `The Parent and Grandparent Super Visa allows parents and grandparents of Canadian citizens and permanent residents to visit Canada for extended stays. Private medical insurance is a required part of the application.

## Insurance requirements (check before applying)

At the time of writing, Immigration, Refugees and Citizenship Canada (IRCC) requires that the insurance:

- is from a **Canadian insurance company**, or an eligible foreign insurer approved under IRCC rules;
- is valid for **at least one year** from the date of entry;
- provides at least **$100,000** of emergency coverage;
- covers **health care, hospitalization and repatriation**;
- is **paid** — in full or by instalments with a deposit — and valid for each entry.

Requirements can change. Always confirm the current rules on the [official Government of Canada Super Visa page](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa.html).

## Choosing a policy

- **Coverage amount** — $100,000 is the minimum; higher amounts give more protection.
- **Deductible** — a higher deductible lowers the premium but increases out-of-pocket costs.
- **Pre-existing conditions** — check how "stable" is defined and what is excluded.
- **Refund rules** — what happens if the visa is refused or your parents leave early.

## Insurance does not guarantee a visa

The decision on the visa is made by IRCC. A policy simply needs to meet the insurance requirement.

[Request a Super Visa insurance quote](/en/quote/super-visa) — consultations are available in English, Russian and Hebrew.`,
      },
      ru: {
        title: "Страховка для Super Visa в Канаде: что нужно знать семьям",
        excerpt: "Требования к страховке для Super Visa для родителей, бабушек и дедушек — и практические советы по выбору полиса.",
        body: `Super Visa для родителей, бабушек и дедушек позволяет родственникам граждан и постоянных жителей Канады приезжать на длительный срок. Частная медицинская страховка — обязательная часть заявления.

## Требования к страховке (проверьте перед подачей)

На момент подготовки статьи IRCC требует, чтобы страховка:

- была выдана **канадской страховой компанией** или иностранной компанией, допущенной по правилам IRCC;
- действовала **не менее одного года** с даты въезда;
- обеспечивала экстренное покрытие не менее **$100 000**;
- покрывала **медицинскую помощь, госпитализацию и репатриацию**;
- была **оплачена** — полностью или в рассрочку с первоначальным взносом — и действовала при каждом въезде.

Требования могут меняться. Всегда сверяйтесь с [официальной страницей правительства Канады о Super Visa](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa.html).

## Как выбрать полис

- **Сумма покрытия** — $100 000 — минимум; большая сумма даёт больше защиты.
- **Франшиза** — чем она выше, тем ниже взнос, но тем больше вы платите сами.
- **Ранее существовавшие заболевания** — уточните, как определяется «стабильность» и что исключено.
- **Правила возврата** — что будет при отказе в визе или раннем отъезде.

## Страховка не гарантирует визу

Решение о визе принимает IRCC. Полис лишь должен соответствовать требованию о страховании.

[Запросите расчёт страховки для Super Visa](/ru/quote/super-visa) — консультации на русском, английском и иврите.`,
      },
      he: {
        title: "ביטוח Super Visa בקנדה: מה משפחות צריכות לדעת",
        excerpt: "דרישות הביטוח של ויזת Super Visa להורים ולסבים — וטיפים מעשיים לבחירת פוליסה.",
        body: `ויזת Super Visa להורים ולסבים מאפשרת להורים ולסבים של אזרחים ותושבי קבע בקנדה לבקר לתקופות ארוכות. ביטוח רפואי פרטי הוא חלק מחייב מהבקשה.

## דרישות הביטוח (בדקו לפני הגשה)

נכון למועד כתיבת המאמר, IRCC דורשת שהביטוח:

- יהיה מ**חברת ביטוח קנדית** או מחברה זרה זכאית שאושרה לפי כללי IRCC;
- יהיה בתוקף **לפחות שנה** מיום הכניסה;
- יספק כיסוי חירום של לפחות **100,000 דולר**;
- יכסה **טיפול רפואי, אשפוז והחזרה לארץ המוצא**;
- יהיה **משולם** — במלואו או בתשלומים עם מקדמה — ובתוקף בכל כניסה.

הדרישות עשויות להשתנות. אמתו תמיד את הכללים העדכניים ב[עמוד הרשמי של ממשלת קנדה](https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa.html).

## בחירת פוליסה

- **סכום הכיסוי** — 100,000 דולר הוא המינימום; סכום גבוה יותר מגן יותר.
- **השתתפות עצמית** — השתתפות גבוהה מורידה את הפרמיה אך מגדילה את התשלום מהכיס.
- **מצבים קודמים** — בדקו איך מוגדרת "יציבות" ומה מוחרג.
- **כללי החזר** — מה קורה אם הוויזה נדחית או אם ההורים עוזבים מוקדם.

## ביטוח אינו מבטיח ויזה

ההחלטה על הוויזה מתקבלת על ידי IRCC. הפוליסה רק צריכה לעמוד בדרישת הביטוח.

[בקשו הצעה לביטוח Super Visa](/he/quote/super-visa) — ייעוץ בעברית, באנגלית וברוסית.`,
      },
    },
  },
  {
    slug: "visitors-to-canada-insurance",
    category: "immigration",
    t: {
      en: {
        title: "Visitors to Canada Insurance: Protecting Your Guests",
        excerpt: "Why visitors need emergency medical insurance in Canada, when to buy it and how to choose the right coverage.",
        body: `Hosting family or friends in Canada is a joy — but visitors are not covered by provincial health plans, and emergency care can be very expensive.

## What visitors insurance covers

Visitors to Canada insurance covers eligible **emergency** medical costs: hospital stays, doctors, diagnostic tests, prescriptions given in an emergency and emergency transportation, up to the policy limit. It is not designed for routine or planned care.

## When to buy

Ideally **before your guests arrive**. Policies bought after arrival are often available but may include a **waiting period** during which sickness that begins is not covered.

## Choosing coverage

- **Coverage amount** — consider age and length of stay.
- **Deductible** — affects both premium and out-of-pocket costs.
- **Pre-existing conditions** — understand the stability requirements.
- **Refunds** — some policies refund unused days if your guests leave early and have no claims.

## Who else uses visitors insurance?

New permanent residents waiting for provincial coverage, returning Canadians and some international workers or students may also need it — eligibility depends on the product.

[Request a visitors insurance quote](/en/quote/visitors) in English, Russian or Hebrew.`,
      },
      ru: {
        title: "Страховка для гостей Канады: как защитить приезжающих",
        excerpt: "Почему гостям нужна экстренная медицинская страховка в Канаде, когда её покупать и как выбрать покрытие.",
        body: `Принимать родных и друзей в Канаде — радость, но гости не покрываются провинциальными медицинскими программами, а экстренная помощь может стоить очень дорого.

## Что покрывает страховка для гостей

Страховка Visitors to Canada покрывает допустимые **экстренные** медицинские расходы: госпитализацию, врачей, диагностику, лекарства в экстренной ситуации и экстренную транспортировку — в пределах лимита полиса. Она не предназначена для планового лечения.

## Когда покупать

Лучше **до приезда гостей**. После прибытия полис часто тоже можно купить, но может действовать **период ожидания**, в течение которого начавшаяся болезнь не покрывается.

## Как выбрать покрытие

- **Сумма покрытия** — учитывайте возраст и срок пребывания.
- **Франшиза** — влияет на взнос и на расходы из собственного кармана.
- **Ранее существовавшие заболевания** — разберитесь с требованиями к стабильности.
- **Возврат** — некоторые полисы возвращают деньги за неиспользованные дни при раннем отъезде без выплат.

## Кому ещё нужна такая страховка?

Новым постоянным жителям в ожидании провинциальной страховки, возвращающимся канадцам, а также некоторым иностранным работникам и студентам — условия зависят от продукта.

[Запросите расчёт страховки для гостей](/ru/quote/visitors) на русском, английском или иврите.`,
      },
      he: {
        title: "ביטוח מבקרים בקנדה: איך להגן על האורחים",
        excerpt: "למה מבקרים צריכים ביטוח רפואי לשעת חירום בקנדה, מתי לרכוש אותו ואיך לבחור כיסוי.",
        body: `לארח משפחה וחברים בקנדה זו שמחה — אבל מבקרים אינם מכוסים בתוכניות הבריאות המחוזיות, וטיפול חירום עלול להיות יקר מאוד.

## מה ביטוח המבקרים מכסה

ביטוח Visitors to Canada מכסה הוצאות רפואיות זכאיות **בשעת חירום**: אשפוז, רופאים, בדיקות אבחון, תרופות במצב חירום והעברה בחירום, עד לתקרת הפוליסה. הוא אינו מיועד לטיפול שגרתי או מתוכנן.

## מתי לרכוש

רצוי **לפני שהאורחים מגיעים**. לרוב אפשר לרכוש גם אחרי ההגעה, אך ייתכן שתחול **תקופת המתנה** שבה מחלה שמתחילה אינה מכוסה.

## בחירת כיסוי

- **סכום הכיסוי** — לפי הגיל ומשך השהייה.
- **השתתפות עצמית** — משפיעה על הפרמיה ועל התשלום מהכיס.
- **מצבים קודמים** — הבינו את דרישות היציבות.
- **החזרים** — חלק מהפוליסות מחזירות ימים שלא נוצלו אם האורחים עוזבים מוקדם ללא תביעות.

## למי עוד מתאים ביטוח מבקרים?

לתושבי קבע חדשים הממתינים לכיסוי מחוזי, לקנדים שחוזרים ולחלק מהעובדים או הסטודנטים הזרים — הזכאות תלויה במוצר.

[בקשו הצעה לביטוח מבקרים](/he/quote/visitors) בעברית, באנגלית או ברוסית.`,
      },
    },
  },
  {
    slug: "travel-insurance-for-canadians",
    category: "travel",
    t: {
      en: {
        title: "Travel Insurance for Canadians: A Practical Guide",
        excerpt: "What your provincial plan covers outside the province, single-trip vs. annual plans and the questions to ask before you travel.",
        body: `Many Canadians assume their provincial health plan will cover them abroad. In reality, provincial plans pay only a small part of emergency costs outside Canada.

## Why travel medical insurance matters

Hospital and physician costs in other countries — especially the United States — can be extremely high. Travel medical insurance helps cover eligible **emergency** costs, and assistance services can help arrange care.

## Single-trip or annual?

- **Single-trip** plans cover the dates of one trip.
- **Multi-trip (annual)** plans cover several trips during a year, each up to a maximum number of days — often good value for frequent travellers and snowbirds.

## Pre-existing conditions

Most policies include a **stability clause**: a condition must have been stable (no new symptoms, treatment or medication changes, as defined by the policy) for a set period before departure. Answer every medical question accurately.

## Trip protection

Trip cancellation and interruption coverage can reimburse non-refundable costs if you have to cancel for a covered reason. Buy it when you book.

## Before you go

- Check government travel advisories for your destination.
- Carry your policy number and the insurer's emergency phone number.
- Call the assistance line before seeking treatment whenever possible.

[Request a travel insurance quote](/en/quote/travel).`,
      },
      ru: {
        title: "Страхование путешествий для канадцев: практическое руководство",
        excerpt: "Что покрывает провинциальная страховка за пределами провинции, полис на одну поездку или годовой, и какие вопросы задать перед поездкой.",
        body: `Многие канадцы считают, что провинциальная медицинская программа покроет их за границей. На деле провинциальные программы оплачивают лишь малую часть экстренных расходов за пределами Канады.

## Почему нужна медицинская страховка для путешествий

Больницы и врачи в других странах — особенно в США — могут стоить очень дорого. Страховка покрывает допустимые **экстренные** расходы, а служба помощи помогает организовать лечение.

## На одну поездку или годовой полис?

- **Single-trip** — покрытие на даты одной поездки.
- **Multi-trip (годовой)** — несколько поездок в течение года, каждая до максимального количества дней. Часто выгоден тем, кто много путешествует, и «снежным птицам».

## Ранее существовавшие заболевания

В большинстве полисов есть **условие стабильности**: заболевание должно быть стабильным (без новых симптомов, лечения или изменения лекарств — по определению полиса) в течение определённого срока до поездки. Отвечайте на все медицинские вопросы точно.

## Защита поездки

Страховка от отмены и прерывания поездки может возместить невозвратные расходы, если поездку пришлось отменить по причине, предусмотренной полисом. Покупайте её при бронировании.

## Перед поездкой

- Проверьте рекомендации правительства по стране назначения.
- Возьмите с собой номер полиса и телефон экстренной помощи страховщика.
- По возможности звоните в службу помощи до обращения за лечением.

[Запросите расчёт страховки для путешествий](/ru/quote/travel).`,
      },
      he: {
        title: "ביטוח נסיעות לקנדים: מדריך מעשי",
        excerpt: "מה מכסה התוכנית המחוזית מחוץ למחוז, נסיעה אחת או תוכנית שנתית, ואילו שאלות לשאול לפני הנסיעה.",
        body: `קנדים רבים מניחים שהתוכנית המחוזית תכסה אותם בחו״ל. בפועל, התוכניות המחוזיות משלמות רק חלק קטן מעלויות החירום מחוץ לקנדה.

## למה ביטוח רפואי לנסיעות חשוב

עלויות בתי חולים ורופאים במדינות אחרות — במיוחד בארצות הברית — עלולות להיות גבוהות מאוד. ביטוח רפואי לנסיעות מכסה הוצאות **חירום** זכאיות, ושירותי הסיוע עוזרים לארגן טיפול.

## נסיעה אחת או שנתי?

- **Single-trip** — כיסוי לתאריכי נסיעה אחת.
- **Multi-trip (שנתי)** — כמה נסיעות בשנה, כל אחת עד מספר ימים מרבי. לרוב משתלם למטיילים תכופים.

## מצבים רפואיים קודמים

ברוב הפוליסות יש **סעיף יציבות**: המצב חייב להיות יציב (ללא תסמינים חדשים, טיפול או שינוי תרופות, לפי הגדרת הפוליסה) לתקופה מוגדרת לפני היציאה. ענו על כל שאלה רפואית במדויק.

## הגנה על הנסיעה

ביטוח ביטול וקטיעת נסיעה יכול להחזיר עלויות שאינן מוחזרות אם יש לבטל מסיבה מכוסה. רכשו אותו בעת ההזמנה.

## לפני היציאה

- בדקו את אזהרות המסע של הממשלה ליעד.
- שמרו את מספר הפוליסה ואת מספר החירום של חברת הביטוח.
- כשאפשר, התקשרו לקו הסיוע לפני פנייה לטיפול.

[בקשו הצעה לביטוח נסיעות](/he/quote/travel).`,
      },
    },
  },
  {
    slug: "health-and-dental-insurance-options",
    category: "health",
    t: {
      en: {
        title: "Health and Dental Insurance Options in Canada",
        excerpt: "No workplace benefits? Here are the main options for individual and family health and dental coverage.",
        body: `Provincial health plans cover doctor visits and hospital care, but not most dental care, many prescription drugs, vision care or paramedical services. That's where personal health and dental insurance comes in.

## Who needs a personal plan?

- Self-employed people and contractors
- Early retirees
- People leaving a job with group benefits
- Families whose employer doesn't offer benefits

## Types of plans

- **Guaranteed-issue plans** — no medical questions; coverage may be more limited, especially for drugs.
- **Underwritten plans** — a health questionnaire; may offer higher drug coverage.
- **Conversion plans** — for people leaving a group plan, often without medical questions if you apply within the deadline.

## What's typically included

Dental (preventive and basic, sometimes major), prescription drugs, vision care, paramedical services such as physiotherapy and massage therapy, and medical equipment — each with its own limits.

## Tips

- Compare **annual maximums** and **reimbursement percentages**, not only the premium.
- Check **waiting periods**, particularly for dental.
- If you're leaving a group plan, **act quickly** — conversion deadlines are short.

[Request a health & dental quote](/en/quote?type=health-dental-insurance).`,
      },
      ru: {
        title: "Медицинское и стоматологическое страхование в Канаде: варианты",
        excerpt: "Нет льгот от работодателя? Основные варианты индивидуальной и семейной медицинской и стоматологической страховки.",
        body: `Провинциальные программы оплачивают визиты к врачу и госпитализацию, но не покрывают большую часть стоматологии, многие рецептурные лекарства, зрение и парамедицинские услуги. Здесь помогает личная медицинская и стоматологическая страховка.

## Кому нужен личный план?

- Самозанятым и подрядчикам
- Тем, кто рано вышел на пенсию
- Тем, кто уходит с работы с групповыми льготами
- Семьям, чей работодатель не предоставляет льготы

## Виды планов

- **Без медицинских вопросов** — покрытие может быть ограниченнее, особенно на лекарства.
- **С андеррайтингом** — анкета о здоровье; может давать больше покрытия на лекарства.
- **Планы перехода** — для тех, кто выходит из группового плана; часто без медицинских вопросов, если подать заявление в срок.

## Что обычно входит

Стоматология (профилактика и базовое лечение, иногда сложное), рецептурные лекарства, зрение, парамедицинские услуги — физиотерапия, массаж — и медицинское оборудование, у каждого вида свои лимиты.

## Советы

- Сравнивайте **годовые лимиты** и **процент возмещения**, а не только взнос.
- Проверяйте **периоды ожидания**, особенно для стоматологии.
- Если выходите из группового плана, **действуйте быстро** — сроки перехода короткие.

[Запросите расчёт медицинской и стоматологической страховки](/ru/quote?type=health-dental-insurance).`,
      },
      he: {
        title: "אפשרויות ביטוח בריאות ושיניים בקנדה",
        excerpt: "אין הטבות ממקום העבודה? אלה האפשרויות העיקריות לביטוח בריאות ושיניים ליחיד ולמשפחה.",
        body: `התוכניות המחוזיות מכסות ביקורי רופא ואשפוז, אבל לא את רוב טיפולי השיניים, תרופות מרשם רבות, ראייה ושירותים פרא-רפואיים. כאן נכנס ביטוח בריאות ושיניים אישי.

## למי מתאימה תוכנית אישית?

- עצמאים וקבלנים
- פורשים מוקדמים
- מי שעוזבים עבודה עם הטבות קבוצתיות
- משפחות שהמעסיק שלהן לא מציע הטבות

## סוגי תוכניות

- **ללא שאלות רפואיות** — הכיסוי עשוי להיות מוגבל יותר, במיוחד לתרופות.
- **עם חיתום** — שאלון בריאות; עשויות להציע כיסוי תרופות גבוה יותר.
- **תוכניות המרה** — למי שעוזבים ביטוח קבוצתי, לרוב ללא שאלות רפואיות אם מגישים בזמן.

## מה בדרך כלל כלול

שיניים (מניעה ובסיס, לעיתים טיפולים מורכבים), תרופות מרשם, ראייה, שירותים פרא-רפואיים כמו פיזיותרפיה ועיסוי, וציוד רפואי — לכל אחד תקרה משלו.

## טיפים

- השוו **תקרות שנתיות** ו**אחוזי החזר**, לא רק את הפרמיה.
- בדקו **תקופות המתנה**, במיוחד לשיניים.
- אם אתם עוזבים ביטוח קבוצתי, **פעלו מהר** — מועדי ההמרה קצרים.

[בקשו הצעה לביטוח בריאות ושיניים](/he/quote?type=health-dental-insurance).`,
      },
    },
  },
];

export const bundledPosts: BlogPost[] = drafts.flatMap((d) =>
  (Object.keys(d.t) as Locale[]).map((locale) => ({
    slug: d.slug,
    locale,
    category: d.category,
    title: d.t[locale].title,
    excerpt: d.t[locale].excerpt,
    body: d.t[locale].body,
    publishedAt: null,
    legalReviewed: false,
  })),
);
