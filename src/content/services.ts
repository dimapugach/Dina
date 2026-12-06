import type { Locale } from "@/lib/i18n/config";

export type ServiceContent = {
  title: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  whatItIs: string;
  options: { title: string; text: string }[];
  benefits: string[];
  limitations: string[];
  faqs: { q: string; a: string }[];
};

export type Service = {
  slug: string;
  icon: "heart" | "activity" | "briefcase" | "smile" | "plane" | "users" | "stamp";
  quoteSource: "quote" | "travel" | "visitors" | "super_visa";
  category: "life" | "health" | "travel";
  officialLinks?: { label: string; href: string }[];
  content: Record<Locale, ServiceContent>;
};

/**
 * NOTE FOR THE OWNER: availability of every product must be confirmed by Dina
 * (which insurers/products she offers in which province). Pages can be hidden
 * in Admin → Services. Super Visa requirements must be re-checked on canada.ca
 * before publishing and periodically afterwards.
 */
export const services: Service[] = [
  // ───────────────────────────── LIFE ─────────────────────────────
  {
    slug: "life-insurance",
    icon: "heart",
    quoteSource: "quote",
    category: "life",
    content: {
      en: {
        title: "Life Insurance",
        short: "Term and permanent coverage, mortgage and family protection.",
        metaTitle: "Life Insurance Winnipeg | Term & Permanent Life Insurance — Dina Griman",
        metaDescription: "Compare term and permanent life insurance, mortgage protection and family protection with a licensed broker in Winnipeg. Advice in English, Russian and Hebrew.",
        intro: "Life insurance gives the people who depend on you a tax-free lump sum if you pass away, so they can keep their home, pay debts and maintain their standard of living.",
        whatItIs: "You pay premiums to an insurance company; if you die while the policy is in force, the insurer pays the death benefit to your beneficiaries. In Canada, life insurance death benefits paid to a named beneficiary are generally received tax-free. The right amount and type depend on your income, debts, family and goals.",
        options: [
          { title: "Term Life Insurance", text: "Coverage for a set period — for example 10, 20 or 30 years — usually the most affordable way to protect a family while children are young or the mortgage is being paid." },
          { title: "Permanent Life Insurance", text: "Whole life and universal life policies that can last your entire life, may build cash value, and are often used for estate planning and final expenses." },
          { title: "Mortgage Protection", text: "Individually owned life insurance sized to your mortgage. Unlike lender mortgage insurance, you own the policy, choose the beneficiary and keep it if you change lenders." },
          { title: "Family Protection", text: "Coverage designed to replace income, fund children's education and cover day-to-day expenses so your family can stay on track." },
        ],
        benefits: ["Financial security for your family", "Generally tax-free death benefit to named beneficiaries", "Flexible terms and amounts", "Premiums for term policies are fixed for the term"],
        limitations: ["Approval and premiums depend on age, health and lifestyle (underwriting)", "Policies include exclusions, such as suicide within the first two years", "Term coverage ends at the end of the term unless renewed or converted, and renewal premiums are higher", "Misstatements on the application can lead to a denied claim"],
        faqs: [
          { q: "How much life insurance do I need?", a: "It depends on your income, debts, mortgage, dependants and goals. Our needs calculator gives a quick preliminary estimate, and a consultation gives a personalized recommendation." },
          { q: "Is life insurance through my employer enough?", a: "Group coverage is a helpful start, but it is often limited (for example one or two times salary) and usually ends when you leave the job. Many families add individual coverage." },
          { q: "Do I need a medical exam?", a: "It depends on the amount, your age and the insurer. Some policies use a health questionnaire only; larger amounts may require exams or tests." },
        ],
      },
      ru: {
        title: "Страхование жизни",
        short: "Срочное и пожизненное страхование, защита ипотеки и семьи.",
        metaTitle: "Страхование жизни в Виннипеге | Срочное и пожизненное — Дина Гриман",
        metaDescription: "Срочное и пожизненное страхование жизни, защита ипотеки и семьи у лицензированного брокера в Виннипеге. Консультации на русском, английском и иврите.",
        intro: "Страхование жизни даёт близким, которые от вас зависят, единовременную необлагаемую налогом выплату в случае вашей смерти, чтобы они могли сохранить дом, погасить долги и привычный уровень жизни.",
        whatItIs: "Вы платите страховые взносы, и если вы уходите из жизни, пока полис действует, страховая компания выплачивает страховую сумму вашим выгодоприобретателям. В Канаде выплаты по страхованию жизни назначенному выгодоприобретателю, как правило, не облагаются налогом. Подходящая сумма и вид полиса зависят от дохода, долгов, семьи и целей.",
        options: [
          { title: "Срочное страхование (Term Life)", text: "Защита на определённый срок — например, 10, 20 или 30 лет. Обычно самый доступный способ защитить семью, пока дети маленькие или выплачивается ипотека." },
          { title: "Пожизненное страхование (Permanent Life)", text: "Полисы Whole Life и Universal Life действуют всю жизнь, могут накапливать денежную стоимость и часто используются для планирования наследства и покрытия расходов." },
          { title: "Защита ипотеки", text: "Индивидуальный полис страхования жизни на сумму ипотеки. В отличие от страховки банка, полис принадлежит вам, вы выбираете выгодоприобретателя и сохраняете его при смене банка." },
          { title: "Защита семьи", text: "Покрытие для замены дохода, оплаты образования детей и повседневных расходов, чтобы семья могла жить привычной жизнью." },
        ],
        benefits: ["Финансовая защищённость семьи", "Выплата назначенным выгодоприобретателям, как правило, без налога", "Гибкий выбор срока и суммы", "Взносы по срочному полису фиксированы на весь срок"],
        limitations: ["Одобрение и стоимость зависят от возраста, здоровья и образа жизни (андеррайтинг)", "В полисах есть исключения, например самоубийство в первые два года", "Срочный полис заканчивается в конце срока, если не продлён или не конвертирован; при продлении взносы выше", "Неточные сведения в заявлении могут привести к отказу в выплате"],
        faqs: [
          { q: "Какая сумма страхования жизни мне нужна?", a: "Это зависит от дохода, долгов, ипотеки, иждивенцев и целей. Калькулятор даст быструю предварительную оценку, а консультация — персональную рекомендацию." },
          { q: "Достаточно ли страховки от работодателя?", a: "Групповое страхование — хорошее начало, но обычно оно ограничено (например, одна-две годовые зарплаты) и прекращается при смене работы. Многие семьи дополняют его индивидуальным полисом." },
          { q: "Нужен ли медицинский осмотр?", a: "Зависит от суммы, возраста и страховой компании. Для некоторых полисов достаточно анкеты о здоровье, для больших сумм могут понадобиться обследования." },
        ],
      },
      he: {
        title: "ביטוח חיים",
        short: "ביטוח לתקופה ולכל החיים, הגנה על המשכנתא ועל המשפחה.",
        metaTitle: "ביטוח חיים בוויניפג | ביטוח לתקופה ולכל החיים — דינה גרימן",
        metaDescription: "ביטוח חיים לתקופה ולכל החיים, הגנה על משכנתא ועל המשפחה אצל ברוקרית מורשית בוויניפג. ייעוץ בעברית, באנגלית וברוסית.",
        intro: "ביטוח חיים מעניק לאנשים התלויים בכם סכום חד-פעמי פטור ממס במקרה של פטירה, כדי שיוכלו לשמור על הבית, לסלק חובות ולשמור על רמת החיים.",
        whatItIs: "אתם משלמים פרמיות לחברת הביטוח, ואם תלכו לעולמכם בזמן שהפוליסה בתוקף, החברה משלמת את סכום הביטוח למוטבים. בקנדה, תגמולי ביטוח חיים המשולמים למוטב רשום פטורים בדרך כלל ממס. הסכום והסוג המתאימים תלויים בהכנסה, בחובות, במשפחה ובמטרות שלכם.",
        options: [
          { title: "ביטוח חיים לתקופה (Term)", text: "כיסוי לתקופה מוגדרת — למשל 10, 20 או 30 שנה. בדרך כלל הדרך המשתלמת ביותר להגן על המשפחה בזמן שהילדים קטנים או שהמשכנתא משולמת." },
          { title: "ביטוח חיים לכל החיים (Permanent)", text: "פוליסות Whole Life ו-Universal Life שיכולות להימשך כל החיים, עשויות לצבור ערך פדיון, ומשמשות לעיתים קרובות לתכנון עיזבון ולכיסוי הוצאות." },
          { title: "הגנה על המשכנתא", text: "ביטוח חיים אישי בגובה המשכנתא. בניגוד לביטוח של הבנק, הפוליסה שלכם, אתם בוחרים את המוטב ושומרים עליה גם אם תחליפו מלווה." },
          { title: "הגנה על המשפחה", text: "כיסוי שנועד להחליף הכנסה, לממן לימודי ילדים ולכסות הוצאות שוטפות כדי שהמשפחה תמשיך במסלולה." },
        ],
        benefits: ["ביטחון כלכלי למשפחה", "תגמול הפטור בדרך כלל ממס למוטבים רשומים", "גמישות בתקופה ובסכום", "בפוליסה לתקופה הפרמיה קבועה לאורך התקופה"],
        limitations: ["האישור והפרמיה תלויים בגיל, בבריאות ובאורח החיים (חיתום)", "בפוליסות יש החרגות, כגון התאבדות בשנתיים הראשונות", "ביטוח לתקופה מסתיים בתום התקופה אם לא חודש או הומר, והפרמיה בחידוש גבוהה יותר", "מידע לא מדויק בבקשה עלול להוביל לדחיית תביעה"],
        faqs: [
          { q: "כמה ביטוח חיים אני צריך/ה?", a: "זה תלוי בהכנסה, בחובות, במשכנתא, בתלויים ובמטרות. המחשבון שלנו נותן הערכה ראשונית מהירה, ופגישת ייעוץ נותנת המלצה אישית." },
          { q: "האם ביטוח דרך מקום העבודה מספיק?", a: "ביטוח קבוצתי הוא התחלה טובה, אך לרוב הוא מוגבל (למשל פעם או פעמיים השכר השנתי) ומסתיים כשעוזבים את העבודה. משפחות רבות מוסיפות פוליסה אישית." },
          { q: "האם נדרשת בדיקה רפואית?", a: "תלוי בסכום, בגיל ובחברת הביטוח. בחלק מהפוליסות מספיק שאלון בריאות; בסכומים גבוהים ייתכן שיידרשו בדיקות." },
        ],
      },
    },
  },
  // ───────────────────────── CRITICAL ILLNESS ─────────────────────────
  {
    slug: "critical-illness-insurance",
    icon: "activity",
    quoteSource: "quote",
    category: "health",
    content: {
      en: {
        title: "Critical Illness Insurance",
        short: "A lump-sum benefit if you are diagnosed with a covered serious illness.",
        metaTitle: "Critical Illness Insurance Canada | Dina Griman, Licensed Broker",
        metaDescription: "Critical illness insurance in Canada explained: lump-sum benefits for covered conditions such as cancer, heart attack and stroke. Get a personalized quote.",
        intro: "Critical illness insurance pays a one-time, tax-free lump sum if you are diagnosed with a covered condition and survive the waiting period — giving you financial breathing room to focus on recovery.",
        whatItIs: "Policies list specific covered conditions — commonly including life-threatening cancer, heart attack and stroke, among others, depending on the policy. If you meet the policy's definition of a covered condition and survive the survival period (often 30 days), the insurer pays the benefit. You decide how to use the money: replacing income, paying the mortgage, private treatment, travel for care or a caregiver.",
        options: [
          { title: "Term critical illness", text: "Coverage for a set period, such as 10 or 20 years, or to age 65 or 75." },
          { title: "Permanent critical illness", text: "Coverage that can last for life, typically with higher premiums." },
          { title: "Return of premium options", text: "Some policies offer optional riders that refund premiums if no claim is made, subject to conditions." },
          { title: "Children's coverage", text: "Some insurers offer critical illness coverage designed for children." },
        ],
        benefits: ["Lump-sum payment you can use as you choose", "Helps protect savings and your family's finances during recovery", "Can complement disability and health benefits"],
        limitations: ["Only conditions listed in the policy and meeting its definitions are covered", "A survival period applies, and some conditions have waiting periods (moratorium)", "Pre-existing conditions may be excluded", "Approval and premiums depend on age and health"],
        faqs: [
          { q: "How is the benefit paid?", a: "Usually as a single lump sum after the claim is approved and the survival period is met. Some policies also pay partial benefits for certain early-stage conditions." },
          { q: "Is critical illness the same as disability insurance?", a: "No. Disability insurance replaces part of your monthly income if you can't work; critical illness pays a lump sum on diagnosis of a covered condition, whether or not you can work." },
          { q: "Can I get coverage if I've had health issues?", a: "Possibly, with exclusions or adjusted premiums. A broker can help you understand which options may be available." },
        ],
      },
      ru: {
        title: "Страхование от критических заболеваний",
        short: "Единовременная выплата при диагностировании серьёзного заболевания, указанного в полисе.",
        metaTitle: "Страхование от критических заболеваний в Канаде | Дина Гриман",
        metaDescription: "Страхование от критических заболеваний: единовременная выплата при диагнозах, указанных в полисе (рак, инфаркт, инсульт и др.). Индивидуальный расчёт.",
        intro: "Страхование от критических заболеваний предусматривает единовременную необлагаемую налогом выплату, если вам диагностировано заболевание из списка полиса и вы пережили период выживания. Это даёт финансовую передышку, чтобы сосредоточиться на восстановлении.",
        whatItIs: "В полисе перечислены конкретные заболевания — как правило, это опасные для жизни формы рака, инфаркт, инсульт и другие, в зависимости от полиса. Если диагноз соответствует определению полиса и вы пережили период выживания (часто 30 дней), страховая компания выплачивает сумму. Вы сами решаете, как её использовать: заменить доход, платить ипотеку, оплатить лечение, поездки или уход.",
        options: [
          { title: "Срочное покрытие", text: "Защита на определённый срок, например 10 или 20 лет, либо до 65 или 75 лет." },
          { title: "Пожизненное покрытие", text: "Защита, которая может действовать всю жизнь; взносы обычно выше." },
          { title: "Возврат взносов", text: "Некоторые полисы предлагают дополнительные опции возврата взносов, если выплат не было, — при соблюдении условий." },
          { title: "Покрытие для детей", text: "Некоторые страховые компании предлагают полисы для детей." },
        ],
        benefits: ["Единовременная выплата, которую можно использовать по своему усмотрению", "Помогает сохранить сбережения и финансы семьи на время лечения", "Дополняет страхование нетрудоспособности и медицинские льготы"],
        limitations: ["Покрываются только заболевания из списка полиса и соответствующие его определениям", "Действует период выживания, для некоторых заболеваний — период ожидания", "Ранее существовавшие заболевания могут быть исключены", "Одобрение и стоимость зависят от возраста и здоровья"],
        faqs: [
          { q: "Как производится выплата?", a: "Обычно одной суммой после одобрения заявления и окончания периода выживания. Некоторые полисы предусматривают частичные выплаты при определённых заболеваниях на ранней стадии." },
          { q: "Это то же самое, что страхование нетрудоспособности?", a: "Нет. Страхование нетрудоспособности частично заменяет ежемесячный доход, если вы не можете работать, а страхование от критических заболеваний выплачивает сумму при диагнозе — независимо от того, работаете вы или нет." },
          { q: "Можно ли застраховаться, если были проблемы со здоровьем?", a: "Возможно — с исключениями или повышенными взносами. Брокер поможет понять, какие варианты могут быть доступны." },
        ],
      },
      he: {
        title: "ביטוח מחלות קשות",
        short: "תשלום חד-פעמי באבחון של מחלה קשה המכוסה בפוליסה.",
        metaTitle: "ביטוח מחלות קשות בקנדה | דינה גרימן, ברוקרית מורשית",
        metaDescription: "ביטוח מחלות קשות בקנדה: תשלום חד-פעמי באבחון מחלות המכוסות בפוליסה, כגון סרטן, התקף לב ושבץ. קבלו הצעה מותאמת אישית.",
        intro: "ביטוח מחלות קשות משלם סכום חד-פעמי פטור ממס אם אובחנתם במחלה המכוסה בפוליסה ושרדתם את תקופת ההמתנה — ומעניק מרווח כלכלי להתמקד בהחלמה.",
        whatItIs: "הפוליסה מפרטת מחלות מכוסות ספציפיות — בדרך כלל סרטן מסכן חיים, התקף לב ושבץ, ועוד, בהתאם לפוליסה. אם האבחנה עומדת בהגדרות הפוליסה ושרדתם את תקופת ההישרדות (לרוב 30 יום), החברה משלמת את הסכום. אתם מחליטים כיצד להשתמש בו: החלפת הכנסה, משכנתא, טיפול פרטי, נסיעות לטיפול או מטפל.",
        options: [
          { title: "כיסוי לתקופה", text: "כיסוי לתקופה מוגדרת, כמו 10 או 20 שנה, או עד גיל 65 או 75." },
          { title: "כיסוי לכל החיים", text: "כיסוי שיכול להימשך כל החיים, בדרך כלל בפרמיה גבוהה יותר." },
          { title: "החזר פרמיות", text: "חלק מהפוליסות מציעות נספחים להחזר פרמיות אם לא הוגשה תביעה, בכפוף לתנאים." },
          { title: "כיסוי לילדים", text: "חלק מחברות הביטוח מציעות כיסוי מחלות קשות המיועד לילדים." },
        ],
        benefits: ["סכום חד-פעמי לשימוש לפי בחירתכם", "מסייע להגן על החסכונות ועל הכספים של המשפחה בזמן ההחלמה", "משלים ביטוח אובדן כושר עבודה והטבות בריאות"],
        limitations: ["מכוסות רק מחלות המופיעות בפוליסה ועומדות בהגדרותיה", "חלה תקופת הישרדות, ולחלק מהמחלות תקופת אכשרה", "מצבים רפואיים קודמים עשויים להיות מוחרגים", "האישור והפרמיה תלויים בגיל ובבריאות"],
        faqs: [
          { q: "איך משולם התגמול?", a: "בדרך כלל כסכום אחד לאחר אישור התביעה וסיום תקופת ההישרדות. חלק מהפוליסות משלמות גם תגמול חלקי למצבים מסוימים בשלב מוקדם." },
          { q: "האם זה כמו ביטוח אובדן כושר עבודה?", a: "לא. ביטוח אובדן כושר מחליף חלק מההכנסה החודשית אם אינכם יכולים לעבוד; ביטוח מחלות קשות משלם סכום חד-פעמי באבחון, בין אם אתם עובדים ובין אם לא." },
          { q: "אפשר להצטרף אם היו לי בעיות בריאות?", a: "ייתכן, עם החרגות או בפרמיה מותאמת. ברוקר יעזור לכם להבין אילו אפשרויות עשויות להיות זמינות." },
        ],
      },
    },
  },
  // ───────────────────────── DISABILITY ─────────────────────────
  {
    slug: "disability-insurance",
    icon: "briefcase",
    quoteSource: "quote",
    category: "life",
    content: {
      en: {
        title: "Disability Insurance",
        short: "Income replacement if illness or injury stops you from working.",
        metaTitle: "Disability Insurance Manitoba | Income Protection — Dina Griman",
        metaDescription: "Disability insurance for employees and self-employed Canadians: income replacement, disability protection and loan protection. Speak with a licensed broker.",
        intro: "Your ability to earn an income is one of your most valuable assets. Disability insurance pays a monthly benefit if an illness or injury prevents you from working.",
        whatItIs: "After a waiting (elimination) period, the policy pays a monthly benefit — typically a percentage of your income — for as long as you meet the policy's definition of disability, up to the benefit period. Individual policies are especially important for self-employed people and business owners, who often have no group coverage.",
        options: [
          { title: "Income Replacement", text: "Monthly benefits designed to replace a portion of your earnings while you recover." },
          { title: "Disability Protection", text: "Short-term and long-term options with different waiting periods and benefit periods." },
          { title: "Loan Protection", text: "Coverage that helps keep up with mortgage, loan or business-expense payments during a disability." },
          { title: "For employees and the self-employed", text: "Individual policies that stay with you if you change jobs, and options for contractors and business owners." },
        ],
        benefits: ["Protects your monthly cash flow", "Benefits from individually-paid policies are generally received tax-free", "Portable — not tied to an employer", "Options for self-employed clients"],
        limitations: ["Benefits are usually a percentage of income, not 100%", "A waiting period applies before benefits start", "The definition of disability (own occupation vs. any occupation) affects claims", "Pre-existing conditions and certain activities may be excluded; approval depends on underwriting"],
        faqs: [
          { q: "I have group benefits at work. Do I need more?", a: "Group long-term disability may be limited, taxable if the employer pays the premium, and ends when you leave. A review can show whether there is a gap." },
          { q: "I'm self-employed. Can I qualify?", a: "Yes, many insurers offer coverage for self-employed people. Income is usually verified with tax documents during the application." },
          { q: "What is the waiting period?", a: "The time between the start of a disability and the start of benefits, often 30, 60, 90 or 120 days. A longer waiting period usually means lower premiums." },
        ],
      },
      ru: {
        title: "Страхование нетрудоспособности",
        short: "Замена дохода, если болезнь или травма лишает вас возможности работать.",
        metaTitle: "Страхование нетрудоспособности в Манитобе | Защита дохода — Дина Гриман",
        metaDescription: "Страхование нетрудоспособности для работающих по найму и самозанятых: замена дохода, защита при нетрудоспособности и защита кредитов. Консультация брокера.",
        intro: "Способность зарабатывать — один из самых ценных ваших активов. Страхование нетрудоспособности выплачивает ежемесячное пособие, если болезнь или травма не позволяет вам работать.",
        whatItIs: "После периода ожидания полис выплачивает ежемесячное пособие — обычно процент от дохода — пока вы соответствуете определению нетрудоспособности в полисе, в пределах срока выплат. Индивидуальные полисы особенно важны для самозанятых и владельцев бизнеса, у которых часто нет группового страхования.",
        options: [
          { title: "Замена дохода", text: "Ежемесячные выплаты, частично заменяющие заработок на время восстановления." },
          { title: "Защита при нетрудоспособности", text: "Краткосрочные и долгосрочные варианты с разными периодами ожидания и сроками выплат." },
          { title: "Защита кредитов", text: "Помогает продолжать платить ипотеку, кредиты или расходы бизнеса во время нетрудоспособности." },
          { title: "Для работающих и самозанятых", text: "Индивидуальные полисы, которые остаются с вами при смене работы, и варианты для подрядчиков и владельцев бизнеса." },
        ],
        benefits: ["Защищает ежемесячный денежный поток", "Выплаты по индивидуально оплачиваемым полисам, как правило, не облагаются налогом", "Не привязано к работодателю", "Варианты для самозанятых"],
        limitations: ["Выплаты обычно составляют процент от дохода, а не 100%", "Выплаты начинаются после периода ожидания", "Определение нетрудоспособности (своя профессия или любая) влияет на выплаты", "Ранее существовавшие заболевания и некоторые виды деятельности могут быть исключены; одобрение зависит от андеррайтинга"],
        faqs: [
          { q: "У меня есть групповая страховка на работе. Нужно ли что-то ещё?", a: "Групповое долгосрочное страхование может быть ограничено, облагаться налогом, если взносы платит работодатель, и прекращается при увольнении. Анализ покажет, есть ли пробел в защите." },
          { q: "Я самозанятый. Могу ли я застраховаться?", a: "Да, многие страховые компании предлагают полисы для самозанятых. Доход обычно подтверждается налоговыми документами при оформлении." },
          { q: "Что такое период ожидания?", a: "Время между началом нетрудоспособности и началом выплат — часто 30, 60, 90 или 120 дней. Чем длиннее период, тем обычно ниже взносы." },
        ],
      },
      he: {
        title: "ביטוח אובדן כושר עבודה",
        short: "תחליף הכנסה כאשר מחלה או פציעה מונעות מכם לעבוד.",
        metaTitle: "ביטוח אובדן כושר עבודה במניטובה | הגנה על הכנסה — דינה גרימן",
        metaDescription: "ביטוח אובדן כושר עבודה לשכירים ולעצמאים בקנדה: תחליף הכנסה, הגנה באובדן כושר והגנה על הלוואות. ייעוץ עם ברוקרית מורשית.",
        intro: "היכולת שלכם להשתכר היא אחד הנכסים החשובים ביותר. ביטוח אובדן כושר עבודה משלם תגמול חודשי אם מחלה או פציעה מונעות מכם לעבוד.",
        whatItIs: "לאחר תקופת המתנה, הפוליסה משלמת תגמול חודשי — בדרך כלל אחוז מההכנסה — כל עוד אתם עומדים בהגדרת אובדן הכושר שבפוליסה, עד לתום תקופת התגמולים. פוליסות אישיות חשובות במיוחד לעצמאים ולבעלי עסקים, שלרוב אין להם ביטוח קבוצתי.",
        options: [
          { title: "תחליף הכנסה", text: "תגמולים חודשיים שנועדו להחליף חלק מההשתכרות בזמן ההחלמה." },
          { title: "הגנה באובדן כושר", text: "אפשרויות לטווח קצר ולטווח ארוך עם תקופות המתנה ותגמולים שונות." },
          { title: "הגנה על הלוואות", text: "כיסוי שעוזר להמשיך לשלם משכנתא, הלוואות או הוצאות עסק בתקופת אובדן כושר." },
          { title: "לשכירים ולעצמאים", text: "פוליסות אישיות שנשארות איתכם גם כשמחליפים עבודה, ואפשרויות לקבלנים ולבעלי עסקים." },
        ],
        benefits: ["הגנה על תזרים המזומנים החודשי", "תגמולים מפוליסה בתשלום אישי פטורים בדרך כלל ממס", "לא תלוי במעסיק", "אפשרויות לעצמאים"],
        limitations: ["התגמול הוא בדרך כלל אחוז מההכנסה ולא 100%", "חלה תקופת המתנה לפני תחילת התשלומים", "הגדרת אובדן הכושר (במקצוע שלכם או בכל עיסוק) משפיעה על התביעות", "מצבים קודמים ופעילויות מסוימות עשויים להיות מוחרגים; האישור תלוי בחיתום"],
        faqs: [
          { q: "יש לי ביטוח קבוצתי בעבודה. אני צריך/ה עוד?", a: "ביטוח קבוצתי עשוי להיות מוגבל, חייב במס אם המעסיק משלם את הפרמיה, ומסתיים עם עזיבת העבודה. בדיקה תראה אם יש פער." },
          { q: "אני עצמאי/ת. אפשר להצטרף?", a: "כן, חברות ביטוח רבות מציעות כיסוי לעצמאים. ההכנסה מאומתת בדרך כלל באמצעות מסמכי מס בעת הבקשה." },
          { q: "מהי תקופת ההמתנה?", a: "הזמן שבין תחילת אובדן הכושר לתחילת התגמולים — לרוב 30, 60, 90 או 120 יום. תקופה ארוכה יותר פירושה בדרך כלל פרמיה נמוכה יותר." },
        ],
      },
    },
  },
  // ───────────────────────── HEALTH & DENTAL ─────────────────────────
  {
    slug: "health-dental-insurance",
    icon: "smile",
    quoteSource: "quote",
    category: "health",
    content: {
      en: {
        title: "Health & Dental Insurance",
        short: "Dental, prescription drugs, vision care and extended health benefits.",
        metaTitle: "Health & Dental Insurance Manitoba | Individual & Family Plans — Dina Griman",
        metaDescription: "Individual and family health and dental insurance: dental, prescription drugs, vision care and extended health benefits that provincial plans don't cover.",
        intro: "Provincial health plans don't cover everything. Personal health and dental insurance helps pay for dental care, prescription drugs, vision care and other services.",
        whatItIs: "Individual and family health plans reimburse a portion of eligible expenses up to plan limits. They are popular with self-employed people, early retirees, people leaving a group plan and families without workplace benefits. Some plans are guaranteed-issue (no medical questions); others use a health questionnaire and may offer broader coverage.",
        options: [
          { title: "Dental Coverage", text: "Preventive and basic dental care such as check-ups, cleanings and fillings; some plans include major services." },
          { title: "Prescription Drug Coverage", text: "Reimbursement for eligible prescription medications, subject to plan limits and formularies." },
          { title: "Vision Care", text: "Eye exams, glasses and contact lenses up to plan maximums." },
          { title: "Extended Health Benefits", text: "Paramedical services (physiotherapy, massage therapy, chiropractic and others), medical equipment and more." },
          { title: "Benefit Plans", text: "Options for individuals and families, and conversion plans when leaving a group plan." },
        ],
        benefits: ["Predictable costs for routine care", "Coverage for services provincial plans don't cover", "Options without medical questions", "Plans for families and retirees"],
        limitations: ["Annual and per-service maximums apply", "Waiting periods may apply to some benefits (often dental)", "Pre-existing conditions may be excluded or limited", "Reimbursement percentages vary by plan"],
        faqs: [
          { q: "I'm leaving my job's benefit plan. What are my options?", a: "Many insurers offer conversion plans if you apply within a limited time after group coverage ends. It is worth reviewing options before your group plan ends." },
          { q: "Do I need to answer health questions?", a: "Some plans don't require medical questions, but coverage may be more limited. Plans with underwriting may offer more drug coverage." },
          { q: "Can I cover my whole family?", a: "Yes, most plans offer family coverage for a spouse and eligible dependent children." },
        ],
      },
      ru: {
        title: "Медицинское и стоматологическое страхование",
        short: "Стоматология, рецептурные лекарства, зрение и расширенные медицинские льготы.",
        metaTitle: "Медицинская и стоматологическая страховка в Манитобе — Дина Гриман",
        metaDescription: "Индивидуальные и семейные планы: стоматология, рецептурные лекарства, зрение и расширенные медицинские льготы, которые не покрывает провинциальная страховка.",
        intro: "Провинциальные программы здравоохранения покрывают не всё. Личная медицинская и стоматологическая страховка помогает оплачивать стоматологию, рецептурные лекарства, зрение и другие услуги.",
        whatItIs: "Индивидуальные и семейные планы возмещают часть допустимых расходов в пределах лимитов. Они популярны среди самозанятых, ранних пенсионеров, людей, покидающих групповой план, и семей без льгот от работодателя. Некоторые планы оформляются без медицинских вопросов, другие — с анкетой о здоровье и могут давать более широкое покрытие.",
        options: [
          { title: "Стоматология", text: "Профилактика и базовое лечение: осмотры, чистка, пломбы; некоторые планы включают сложные услуги." },
          { title: "Рецептурные лекарства", text: "Возмещение стоимости допустимых рецептурных препаратов в пределах лимитов плана." },
          { title: "Зрение", text: "Проверка зрения, очки и контактные линзы в пределах максимальных сумм." },
          { title: "Расширенные медицинские льготы", text: "Парамедицинские услуги (физиотерапия, массаж, хиропрактика и др.), медицинское оборудование и многое другое." },
          { title: "Планы льгот", text: "Варианты для частных лиц и семей, а также планы перехода при выходе из группового плана." },
        ],
        benefits: ["Предсказуемые расходы на регулярное лечение", "Покрытие услуг, которые не оплачивает провинция", "Варианты без медицинских вопросов", "Планы для семей и пенсионеров"],
        limitations: ["Действуют годовые лимиты и лимиты на услуги", "Для некоторых льгот (часто стоматологии) есть период ожидания", "Ранее существовавшие заболевания могут быть исключены или ограничены", "Процент возмещения зависит от плана"],
        faqs: [
          { q: "Я ухожу с работы и теряю льготы. Какие есть варианты?", a: "Многие страховые компании предлагают планы перехода, если подать заявление в ограниченный срок после окончания группового покрытия. Стоит рассмотреть варианты заранее." },
          { q: "Нужно ли отвечать на вопросы о здоровье?", a: "Некоторые планы не требуют медицинских вопросов, но покрытие может быть ограниченным. Планы с андеррайтингом могут давать больше покрытия на лекарства." },
          { q: "Можно ли застраховать всю семью?", a: "Да, большинство планов предлагают семейное покрытие для супруга(и) и детей, отвечающих условиям." },
        ],
      },
      he: {
        title: "ביטוח בריאות ושיניים",
        short: "טיפולי שיניים, תרופות מרשם, ראייה והטבות בריאות מורחבות.",
        metaTitle: "ביטוח בריאות ושיניים במניטובה | תוכניות ליחיד ולמשפחה — דינה גרימן",
        metaDescription: "ביטוח בריאות ושיניים ליחיד ולמשפחה: שיניים, תרופות מרשם, ראייה והטבות בריאות מורחבות שאינן מכוסות בתוכנית המחוזית.",
        intro: "תוכניות הבריאות המחוזיות לא מכסות הכול. ביטוח בריאות ושיניים אישי עוזר לשלם על טיפולי שיניים, תרופות מרשם, ראייה ושירותים נוספים.",
        whatItIs: "תוכניות ליחיד ולמשפחה מחזירות חלק מההוצאות הזכאיות עד לתקרות התוכנית. הן פופולריות בקרב עצמאים, פורשים מוקדמים, מי שעוזבים ביטוח קבוצתי ומשפחות ללא הטבות ממקום העבודה. חלק מהתוכניות ללא שאלות רפואיות; אחרות כוללות שאלון בריאות ועשויות להציע כיסוי רחב יותר.",
        options: [
          { title: "כיסוי שיניים", text: "טיפולי מניעה ובסיס כמו בדיקות, ניקוי וסתימות; חלק מהתוכניות כוללות טיפולים מורכבים." },
          { title: "כיסוי תרופות מרשם", text: "החזר על תרופות מרשם זכאיות, בכפוף לתקרות ולרשימות התרופות של התוכנית." },
          { title: "ראייה", text: "בדיקות עיניים, משקפיים ועדשות מגע עד לתקרה." },
          { title: "הטבות בריאות מורחבות", text: "שירותים פרא-רפואיים (פיזיותרפיה, עיסוי, כירופרקטיקה ועוד), ציוד רפואי ועוד." },
          { title: "תוכניות הטבות", text: "אפשרויות ליחידים ולמשפחות, ותוכניות המרה בעת עזיבת ביטוח קבוצתי." },
        ],
        benefits: ["עלויות צפויות לטיפול שוטף", "כיסוי לשירותים שהתוכנית המחוזית אינה מכסה", "אפשרויות ללא שאלות רפואיות", "תוכניות למשפחות ולפורשים"],
        limitations: ["חלות תקרות שנתיות ותקרות לשירות", "ייתכנו תקופות המתנה להטבות מסוימות (לרוב שיניים)", "מצבים קודמים עשויים להיות מוחרגים או מוגבלים", "אחוזי ההחזר משתנים בין התוכניות"],
        faqs: [
          { q: "אני עוזב/ת את ביטוח ההטבות בעבודה. מה האפשרויות?", a: "חברות רבות מציעות תוכניות המרה אם מגישים בקשה בתוך זמן מוגבל לאחר סיום הכיסוי הקבוצתי. כדאי לבחון את האפשרויות מראש." },
          { q: "האם צריך לענות על שאלות בריאות?", a: "יש תוכניות ללא שאלות רפואיות, אך הכיסוי עשוי להיות מוגבל יותר. תוכניות עם חיתום עשויות להציע יותר כיסוי לתרופות." },
          { q: "אפשר לבטח את כל המשפחה?", a: "כן, רוב התוכניות מציעות כיסוי משפחתי לבן/בת זוג ולילדים זכאים." },
        ],
      },
    },
  },
  // ───────────────────────── TRAVEL ─────────────────────────
  {
    slug: "travel-insurance",
    icon: "plane",
    quoteSource: "travel",
    category: "travel",
    content: {
      en: {
        title: "Travel Insurance",
        short: "Emergency medical and trip protection when you travel outside your province.",
        metaTitle: "Travel Insurance Manitoba | Emergency Medical for Canadians — Dina Griman",
        metaDescription: "Travel insurance for Canadians in Manitoba and across Canada: emergency medical, trip protection, single-trip and multi-trip plans. Request a quote.",
        intro: "Provincial health plans cover very little of the cost of emergency care outside Canada — and sometimes outside your province. Travel insurance helps protect you from large, unexpected medical bills.",
        whatItIs: "Emergency medical travel insurance covers eligible costs of sudden and unforeseen illness or injury while travelling, such as hospital stays, physician services and emergency transportation, up to the policy limit. Trip protection can cover non-refundable costs if you have to cancel or interrupt a trip for a covered reason.",
        options: [
          { title: "Emergency Medical Insurance", text: "Coverage for eligible emergency medical expenses while you travel." },
          { title: "Travel Protection", text: "Trip cancellation and interruption, baggage and other benefits, depending on the plan." },
          { title: "Single-Trip Plans", text: "Coverage for the dates of one trip." },
          { title: "Multi-Trip (Annual) Plans", text: "Coverage for multiple trips in a year, each up to a maximum number of days." },
        ],
        benefits: ["Protection from high emergency medical costs abroad", "24/7 emergency assistance services, depending on the insurer", "Options for seniors and travellers with medical conditions", "Single-trip and annual plans"],
        limitations: ["Pre-existing conditions must usually be stable for a set period to be covered", "Medical questionnaires must be answered accurately — errors can void coverage", "Coverage is for emergencies, not planned treatment", "Exclusions apply, including some high-risk activities and travel advisories"],
        faqs: [
          { q: "Doesn't my provincial health plan cover me abroad?", a: "Provincial plans pay only a small portion of emergency costs outside Canada. The difference can be very large, which is why travel medical insurance is recommended." },
          { q: "I have a medical condition. Can I still get coverage?", a: "Often yes, if the condition has been stable for the period required by the policy. Answering the medical questionnaire accurately is essential." },
          { q: "When should I buy travel insurance?", a: "Ideally when you book the trip, especially if you want trip cancellation coverage." },
        ],
      },
      ru: {
        title: "Страхование путешествий",
        short: "Экстренная медицинская помощь и защита поездки за пределами провинции.",
        metaTitle: "Страхование путешествий в Манитобе | Медицинская страховка для канадцев — Дина Гриман",
        metaDescription: "Страхование путешествий для жителей Манитобы и всей Канады: экстренная медицинская помощь, защита поездки, полисы на одну и несколько поездок.",
        intro: "Провинциальные программы покрывают лишь малую часть стоимости экстренной помощи за пределами Канады, а иногда и за пределами вашей провинции. Страхование путешествий защищает от крупных непредвиденных медицинских счетов.",
        whatItIs: "Медицинская страховка для путешествий покрывает допустимые расходы на внезапное и непредвиденное заболевание или травму в поездке — госпитализацию, услуги врачей, экстренную транспортировку — в пределах лимита полиса. Защита поездки может покрыть невозвратные расходы при отмене или прерывании поездки по причине, предусмотренной полисом.",
        options: [
          { title: "Экстренная медицинская страховка", text: "Покрытие допустимых экстренных медицинских расходов в поездке." },
          { title: "Защита поездки", text: "Отмена и прерывание поездки, багаж и другие опции — в зависимости от плана." },
          { title: "Полис на одну поездку", text: "Покрытие на даты одной поездки." },
          { title: "Годовой полис (Multi-Trip)", text: "Покрытие нескольких поездок в течение года, каждая — до максимального количества дней." },
        ],
        benefits: ["Защита от высоких медицинских расходов за границей", "Круглосуточная помощь в экстренных ситуациях — в зависимости от страховщика", "Варианты для пожилых и путешественников с заболеваниями", "Полисы на одну поездку и годовые"],
        limitations: ["Ранее существовавшие заболевания обычно покрываются, только если они стабильны определённый период", "На медицинские вопросы нужно отвечать точно — ошибки могут аннулировать покрытие", "Покрываются экстренные случаи, а не плановое лечение", "Есть исключения, включая некоторые опасные виды деятельности и предупреждения о поездках"],
        faqs: [
          { q: "Разве провинциальная страховка не действует за границей?", a: "Провинциальные программы оплачивают лишь небольшую часть экстренных расходов за пределами Канады. Разница может быть очень большой, поэтому медицинскую страховку для путешествий рекомендуют оформлять." },
          { q: "У меня есть хроническое заболевание. Можно ли застраховаться?", a: "Часто да, если состояние было стабильным в течение срока, требуемого полисом. Очень важно точно заполнить медицинскую анкету." },
          { q: "Когда лучше покупать страховку?", a: "Лучше всего — при бронировании поездки, особенно если нужна страховка от отмены поездки." },
        ],
      },
      he: {
        title: "ביטוח נסיעות",
        short: "כיסוי רפואי לשעת חירום והגנה על הנסיעה מחוץ למחוז.",
        metaTitle: "ביטוח נסיעות במניטובה | ביטוח רפואי לקנדים בחו״ל — דינה גרימן",
        metaDescription: "ביטוח נסיעות לתושבי מניטובה וקנדה: כיסוי רפואי לשעת חירום, הגנה על הנסיעה, תוכניות לנסיעה אחת ולנסיעות מרובות.",
        intro: "התוכניות המחוזיות מכסות רק חלק קטן מעלות טיפול חירום מחוץ לקנדה — ולעיתים גם מחוץ למחוז. ביטוח נסיעות מגן עליכם מפני חשבונות רפואיים גבוהים ובלתי צפויים.",
        whatItIs: "ביטוח רפואי לנסיעות מכסה הוצאות זכאיות בגין מחלה או פציעה פתאומית ובלתי צפויה בזמן נסיעה, כמו אשפוז, שירותי רופא והעברה בחירום, עד לתקרת הפוליסה. הגנה על הנסיעה יכולה לכסות עלויות שאינן מוחזרות אם יש לבטל או לקטוע נסיעה מסיבה מכוסה.",
        options: [
          { title: "ביטוח רפואי לשעת חירום", text: "כיסוי להוצאות רפואיות זכאיות בשעת חירום בזמן הנסיעה." },
          { title: "הגנה על הנסיעה", text: "ביטול וקטיעת נסיעה, כבודה והטבות נוספות, בהתאם לתוכנית." },
          { title: "תוכנית לנסיעה אחת", text: "כיסוי לתאריכי נסיעה אחת." },
          { title: "תוכנית שנתית (Multi-Trip)", text: "כיסוי לכמה נסיעות בשנה, כל אחת עד למספר ימים מרבי." },
        ],
        benefits: ["הגנה מפני עלויות רפואיות גבוהות בחו״ל", "סיוע חירום מסביב לשעון, בהתאם לחברה", "אפשרויות למבוגרים ולנוסעים עם מצבים רפואיים", "תוכניות לנסיעה אחת ותוכניות שנתיות"],
        limitations: ["מצבים רפואיים קודמים מכוסים בדרך כלל רק אם היו יציבים לתקופה מוגדרת", "יש לענות על השאלון הרפואי במדויק — טעויות עלולות לבטל את הכיסוי", "הכיסוי הוא למקרי חירום ולא לטיפול מתוכנן", "חלות החרגות, כולל פעילויות מסוכנות ואזהרות מסע"],
        faqs: [
          { q: "התוכנית המחוזית לא מכסה אותי בחו״ל?", a: "התוכניות המחוזיות משלמות רק חלק קטן מעלויות החירום מחוץ לקנדה. ההפרש עלול להיות גדול מאוד, ולכן מומלץ לרכוש ביטוח רפואי לנסיעות." },
          { q: "יש לי מצב רפואי. אפשר לקבל כיסוי?", a: "לעיתים קרובות כן, אם המצב היה יציב בתקופה הנדרשת בפוליסה. חשוב מאוד למלא את השאלון הרפואי במדויק." },
          { q: "מתי כדאי לרכוש ביטוח נסיעות?", a: "רצוי בעת הזמנת הנסיעה, במיוחד אם רוצים כיסוי לביטול נסיעה." },
        ],
      },
    },
  },
  // ───────────────────────── VISITORS ─────────────────────────
  {
    slug: "visitors-to-canada-insurance",
    icon: "users",
    quoteSource: "visitors",
    category: "travel",
    content: {
      en: {
        title: "Visitors to Canada Insurance",
        short: "Emergency medical coverage for relatives and guests visiting Canada.",
        metaTitle: "Visitors to Canada Insurance | Emergency Medical for Guests — Dina Griman",
        metaDescription: "Visitors to Canada insurance for parents, relatives and guests: emergency medical coverage while in Canada. Advice in English, Russian and Hebrew.",
        intro: "Visitors to Canada are not covered by provincial health plans. A visitors' emergency medical policy helps protect your guests — and your family — from the cost of unexpected medical care.",
        whatItIs: "Visitors to Canada insurance covers eligible emergency medical expenses for people visiting Canada, such as hospital care, physician services, diagnostic tests and emergency transportation, up to the policy limit. It is also commonly purchased by new immigrants waiting for provincial coverage and by international workers or students who are not covered by other plans (eligibility varies by product).",
        options: [
          { title: "Coverage for visiting relatives and guests", text: "Plans for parents, grandparents, relatives and friends visiting you in Canada." },
          { title: "Emergency Medical Coverage", text: "A choice of coverage amounts and deductibles to fit the length of stay and budget." },
          { title: "Coverage for newcomers", text: "Interim coverage for new permanent residents and returning Canadians during the provincial waiting period, where applicable." },
        ],
        benefits: ["Protection from high hospital and physician bills", "Flexible coverage amounts and deductibles", "Coverage can be purchased before or after arrival (conditions apply)", "Refunds for unused days may be available under some policies"],
        limitations: ["Pre-existing conditions are often excluded or limited, depending on stability and plan", "Policies purchased after arrival may include a waiting period for illness", "Coverage is for emergencies, not routine or planned care", "Approval depends on age and answers to eligibility questions"],
        faqs: [
          { q: "When should we buy coverage for visiting parents?", a: "Ideally before they arrive in Canada. Buying after arrival is often possible but may come with a waiting period for sickness." },
          { q: "What coverage amount should we choose?", a: "It depends on age, health and length of stay. Higher amounts offer more protection against large hospital bills. Dina can explain the options." },
          { q: "Is this the same as Super Visa insurance?", a: "Super Visa insurance is a visitors policy that must meet specific government requirements. See the Super Visa insurance page for details." },
        ],
      },
      ru: {
        title: "Страхование гостей Канады",
        short: "Экстренное медицинское покрытие для родственников и гостей, приезжающих в Канаду.",
        metaTitle: "Страховка для гостей Канады (Visitors to Canada) — Дина Гриман",
        metaDescription: "Страхование для родителей, родственников и гостей, приезжающих в Канаду: экстренное медицинское покрытие. Консультации на русском, английском и иврите.",
        intro: "Гости Канады не покрываются провинциальными медицинскими программами. Полис экстренной медицинской помощи защищает ваших гостей — и вашу семью — от расходов на непредвиденное лечение.",
        whatItIs: "Страховка Visitors to Canada покрывает допустимые экстренные медицинские расходы приезжающих в Канаду: госпитализацию, услуги врачей, диагностику, экстренную транспортировку — в пределах лимита полиса. Её также часто оформляют новые иммигранты на период ожидания провинциальной страховки, а также иностранные работники и студенты без другого покрытия (условия зависят от продукта).",
        options: [
          { title: "Для родственников и гостей", text: "Планы для родителей, бабушек и дедушек, родственников и друзей, которые приезжают к вам в Канаду." },
          { title: "Экстренное медицинское покрытие", text: "Выбор суммы покрытия и франшизы с учётом срока пребывания и бюджета." },
          { title: "Для новых иммигрантов", text: "Временное покрытие для новых постоянных жителей и возвращающихся канадцев на период ожидания провинциальной страховки, где применимо." },
        ],
        benefits: ["Защита от высоких счетов за больницу и врачей", "Гибкий выбор суммы покрытия и франшизы", "Можно оформить до или после прибытия (с условиями)", "По некоторым полисам возможен возврат за неиспользованные дни"],
        limitations: ["Ранее существовавшие заболевания часто исключены или ограничены — в зависимости от стабильности и плана", "При покупке после прибытия может действовать период ожидания по болезни", "Покрываются экстренные случаи, а не плановое лечение", "Одобрение зависит от возраста и ответов на вопросы"],
        faqs: [
          { q: "Когда покупать страховку для приезжающих родителей?", a: "Лучше до их прибытия в Канаду. Купить после прибытия часто можно, но может действовать период ожидания по болезни." },
          { q: "Какую сумму покрытия выбрать?", a: "Зависит от возраста, здоровья и срока пребывания. Чем выше сумма, тем лучше защита от крупных больничных счетов. Дина объяснит варианты." },
          { q: "Это то же самое, что страховка для Super Visa?", a: "Страховка для Super Visa — это полис для гостей, который должен соответствовать особым требованиям правительства. Подробнее на странице о Super Visa." },
        ],
      },
      he: {
        title: "ביטוח מבקרים בקנדה",
        short: "כיסוי רפואי לשעת חירום לקרובים ולאורחים המבקרים בקנדה.",
        metaTitle: "ביטוח מבקרים בקנדה (Visitors to Canada) — דינה גרימן",
        metaDescription: "ביטוח להורים, לקרובים ולאורחים המבקרים בקנדה: כיסוי רפואי לשעת חירום. ייעוץ בעברית, באנגלית וברוסית.",
        intro: "מבקרים בקנדה אינם מכוסים בתוכניות הבריאות המחוזיות. פוליסת חירום רפואית למבקרים מגינה על האורחים שלכם — ועל המשפחה — מפני עלויות טיפול רפואי בלתי צפוי.",
        whatItIs: "ביטוח Visitors to Canada מכסה הוצאות רפואיות זכאיות בשעת חירום למבקרים בקנדה, כמו אשפוז, שירותי רופא, בדיקות אבחון והעברה בחירום, עד לתקרת הפוליסה. הוא נרכש גם על ידי עולים חדשים בתקופת ההמתנה לכיסוי המחוזי, ועל ידי עובדים או סטודנטים זרים ללא כיסוי אחר (הזכאות משתנה לפי המוצר).",
        options: [
          { title: "לקרובים ולאורחים", text: "תוכניות להורים, לסבים ולסבתות, לקרובים ולחברים המבקרים אתכם בקנדה." },
          { title: "כיסוי רפואי לשעת חירום", text: "בחירה של סכום כיסוי והשתתפות עצמית בהתאם למשך השהייה ולתקציב." },
          { title: "לעולים חדשים", text: "כיסוי זמני לתושבי קבע חדשים ולקנדים שחוזרים, בתקופת ההמתנה לכיסוי המחוזי, כשרלוונטי." },
        ],
        benefits: ["הגנה מפני חשבונות גבוהים של בתי חולים ורופאים", "גמישות בסכום הכיסוי ובהשתתפות העצמית", "ניתן לרכוש לפני ההגעה או אחריה (בכפוף לתנאים)", "בחלק מהפוליסות ייתכן החזר על ימים שלא נוצלו"],
        limitations: ["מצבים רפואיים קודמים מוחרגים או מוגבלים לעיתים קרובות, בהתאם ליציבות ולתוכנית", "ברכישה אחרי ההגעה עשויה לחול תקופת המתנה למחלה", "הכיסוי הוא למקרי חירום ולא לטיפול שגרתי או מתוכנן", "האישור תלוי בגיל ובתשובות לשאלות הזכאות"],
        faqs: [
          { q: "מתי כדאי לרכוש ביטוח להורים המגיעים לביקור?", a: "רצוי לפני הגעתם לקנדה. לרוב אפשר לרכוש גם אחרי ההגעה, אך ייתכן שתחול תקופת המתנה למחלה." },
          { q: "איזה סכום כיסוי לבחור?", a: "תלוי בגיל, בבריאות ובמשך השהייה. סכום גבוה יותר מגן טוב יותר מפני חשבונות אשפוז גדולים. דינה תסביר את האפשרויות." },
          { q: "האם זה כמו ביטוח Super Visa?", a: "ביטוח Super Visa הוא פוליסת מבקרים שחייבת לעמוד בדרישות ממשלתיות ספציפיות. פרטים בעמוד ביטוח Super Visa." },
        ],
      },
    },
  },
  // ───────────────────────── SUPER VISA ─────────────────────────
  {
    slug: "super-visa-insurance",
    icon: "stamp",
    quoteSource: "super_visa",
    category: "travel",
    officialLinks: [
      { label: "Government of Canada — Super Visa for parents and grandparents", href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa.html" },
    ],
    content: {
      en: {
        title: "Super Visa Insurance",
        short: "Coverage for parents and grandparents applying for a Super Visa.",
        metaTitle: "Super Visa Insurance Winnipeg | Parents & Grandparents — Dina Griman",
        metaDescription: "Super Visa insurance for parents and grandparents visiting Canada. Understand the government requirements and request a personalized quote in English, Russian or Hebrew.",
        intro: "The Parent and Grandparent Super Visa lets parents and grandparents of Canadian citizens and permanent residents visit for extended periods. Proof of private medical insurance that meets government requirements is part of the application.",
        whatItIs: "Super Visa insurance is a visitors' emergency medical policy that meets Immigration, Refugees and Citizenship Canada (IRCC) requirements. According to IRCC at the time of writing, the insurance must: be from a Canadian insurance company or an eligible foreign insurer approved under IRCC rules; be valid for at least one year from the date of entry; provide at least $100,000 of emergency coverage; cover health care, hospitalization and repatriation; and be paid (in full or by instalments with a deposit) and valid for each entry, available for review by an officer. Requirements can change — always check the official Government of Canada page before applying.",
        options: [
          { title: "Coverage for parents and grandparents", text: "Policies designed for Super Visa applicants, with coverage amounts of $100,000 and higher." },
          { title: "Deductible choices", text: "Different deductible levels that affect the premium." },
          { title: "Pre-existing condition options", text: "Plans with or without coverage for stable pre-existing conditions, subject to the insurer's definitions." },
          { title: "Payment options", text: "Payment in full or monthly instalments, where offered and accepted under IRCC rules." },
        ],
        benefits: ["Helps meet the insurance requirement of the Super Visa application", "Protects your family from high medical bills", "Explanation of options in English, Russian or Hebrew", "Personalized comparison for your parents' ages and needs"],
        limitations: ["Visa approval is decided by IRCC — insurance does not guarantee a visa", "Pre-existing conditions may be excluded or limited", "Refund and cancellation rules vary (e.g., if the visa is refused)", "Premiums depend on age, coverage amount, deductible and health"],
        faqs: [
          { q: "How much coverage is required?", a: "At the time of writing IRCC requires at least $100,000 of emergency coverage, valid for at least one year from entry. Please confirm current requirements on the Government of Canada website." },
          { q: "What if the visa is refused?", a: "Many insurers refund the premium if the visa is refused, subject to the policy terms and proof of refusal. Terms vary by insurer." },
          { q: "Can we pay monthly?", a: "IRCC allows instalment payments with a deposit; some insurers offer monthly payment plans. Dina can explain which options are available." },
        ],
      },
      ru: {
        title: "Страховка для Super Visa",
        short: "Покрытие для родителей, бабушек и дедушек, оформляющих Super Visa.",
        metaTitle: "Страховка для Super Visa в Виннипеге | Для родителей — Дина Гриман",
        metaDescription: "Страховка для Super Visa для родителей, бабушек и дедушек. Требования правительства Канады и индивидуальный расчёт — на русском, английском или иврите.",
        intro: "Super Visa для родителей, бабушек и дедушек позволяет родственникам граждан и постоянных жителей Канады приезжать на длительный срок. Подтверждение частной медицинской страховки, отвечающей требованиям правительства, — часть заявления.",
        whatItIs: "Страховка для Super Visa — это полис экстренной медицинской помощи для гостей, отвечающий требованиям IRCC (иммиграционной службы Канады). На момент подготовки текста, согласно IRCC, страховка должна: быть выдана канадской страховой компанией или иностранной компанией, допущенной по правилам IRCC; действовать не менее одного года с даты въезда; обеспечивать экстренное покрытие не менее $100 000; покрывать медицинскую помощь, госпитализацию и репатриацию; быть оплачена (полностью или в рассрочку с первоначальным взносом) и действовать при каждом въезде, с возможностью проверки сотрудником. Требования могут меняться — перед подачей всегда проверяйте официальную страницу правительства Канады.",
        options: [
          { title: "Для родителей, бабушек и дедушек", text: "Полисы для заявителей на Super Visa с покрытием от $100 000 и выше." },
          { title: "Выбор франшизы", text: "Разные уровни франшизы влияют на стоимость." },
          { title: "Ранее существовавшие заболевания", text: "Планы с покрытием стабильных ранее существовавших заболеваний или без него — по определениям страховой компании." },
          { title: "Способы оплаты", text: "Полная оплата или ежемесячные платежи — если предлагаются и допускаются правилами IRCC." },
        ],
        benefits: ["Помогает выполнить требование о страховке для Super Visa", "Защищает семью от высоких медицинских счетов", "Объяснение вариантов на русском, английском или иврите", "Индивидуальное сравнение с учётом возраста и потребностей родителей"],
        limitations: ["Решение о визе принимает IRCC — страховка не гарантирует получение визы", "Ранее существовавшие заболевания могут быть исключены или ограничены", "Правила возврата и отмены различаются (например, при отказе в визе)", "Стоимость зависит от возраста, суммы покрытия, франшизы и здоровья"],
        faqs: [
          { q: "Какая сумма покрытия требуется?", a: "На момент подготовки текста IRCC требует экстренное покрытие не менее $100 000 со сроком действия не менее одного года с даты въезда. Уточняйте актуальные требования на сайте правительства Канады." },
          { q: "Что если в визе откажут?", a: "Многие страховые компании возвращают взнос при отказе в визе — по условиям полиса и при наличии подтверждения отказа. Условия различаются." },
          { q: "Можно ли платить помесячно?", a: "IRCC допускает оплату в рассрочку с первоначальным взносом; некоторые страховщики предлагают ежемесячные платежи. Дина расскажет о доступных вариантах." },
        ],
      },
      he: {
        title: "ביטוח Super Visa",
        short: "כיסוי להורים ולסבים ולסבתות המגישים בקשה ל-Super Visa.",
        metaTitle: "ביטוח Super Visa בוויניפג | להורים ולסבים — דינה גרימן",
        metaDescription: "ביטוח Super Visa להורים ולסבים המבקרים בקנדה. הסבר על דרישות ממשלת קנדה והצעה מותאמת אישית בעברית, באנגלית או ברוסית.",
        intro: "ויזת Super Visa להורים ולסבים מאפשרת להורים ולסבים של אזרחים ותושבי קבע בקנדה לבקר לתקופות ארוכות. הוכחה לביטוח רפואי פרטי העומד בדרישות הממשלה היא חלק מהבקשה.",
        whatItIs: "ביטוח Super Visa הוא פוליסת חירום רפואית למבקרים העומדת בדרישות IRCC (משרד ההגירה של קנדה). לפי IRCC, נכון למועד כתיבת הטקסט, הביטוח חייב: להיות מחברת ביטוח קנדית או מחברה זרה זכאית שאושרה לפי כללי IRCC; להיות בתוקף לפחות שנה מיום הכניסה; לספק כיסוי חירום של לפחות 100,000 דולר; לכסות טיפול רפואי, אשפוז והחזרה לארץ המוצא; ולהיות משולם (במלואו או בתשלומים עם מקדמה) ובתוקף בכל כניסה, וזמין לבדיקה של פקיד. הדרישות עשויות להשתנות — יש תמיד לבדוק את עמוד ממשלת קנדה הרשמי לפני הגשת הבקשה.",
        options: [
          { title: "להורים ולסבים", text: "פוליסות למגישי בקשה ל-Super Visa עם כיסוי של 100,000 דולר ומעלה." },
          { title: "בחירת השתתפות עצמית", text: "רמות שונות של השתתפות עצמית המשפיעות על הפרמיה." },
          { title: "מצבים רפואיים קודמים", text: "תוכניות עם או בלי כיסוי למצבים קודמים יציבים, לפי הגדרות חברת הביטוח." },
          { title: "אפשרויות תשלום", text: "תשלום מלא או תשלומים חודשיים, כאשר מוצעים ומותרים לפי כללי IRCC." },
        ],
        benefits: ["מסייע לעמוד בדרישת הביטוח של בקשת ה-Super Visa", "מגן על המשפחה מפני חשבונות רפואיים גבוהים", "הסבר האפשרויות בעברית, באנגלית או ברוסית", "השוואה מותאמת לגיל ולצרכים של ההורים"],
        limitations: ["ההחלטה על הוויזה היא של IRCC — הביטוח אינו מבטיח ויזה", "מצבים רפואיים קודמים עשויים להיות מוחרגים או מוגבלים", "כללי ההחזר והביטול משתנים (למשל אם הוויזה נדחתה)", "הפרמיה תלויה בגיל, בסכום הכיסוי, בהשתתפות העצמית ובבריאות"],
        faqs: [
          { q: "כמה כיסוי נדרש?", a: "נכון למועד כתיבת הטקסט IRCC דורשת כיסוי חירום של לפחות 100,000 דולר, בתוקף לפחות שנה מיום הכניסה. נא לאמת את הדרישות העדכניות באתר ממשלת קנדה." },
          { q: "מה אם הוויזה נדחית?", a: "חברות ביטוח רבות מחזירות את הפרמיה אם הוויזה נדחתה, בכפוף לתנאי הפוליסה ולהוכחת הדחייה. התנאים משתנים בין החברות." },
          { q: "אפשר לשלם בתשלומים חודשיים?", a: "IRCC מתירה תשלום בתשלומים עם מקדמה; חלק מחברות הביטוח מציעות תשלומים חודשיים. דינה תסביר אילו אפשרויות זמינות." },
        ],
      },
    },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
