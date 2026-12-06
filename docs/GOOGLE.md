# 6. Google Reviews, Google Calendar и другие интеграции

## Google Reviews (Places API)
Отзывы и рейтинг загружаются **напрямую из Google** — сайт не хранит и не редактирует их. Если профиля Google Business нет или ключ не задан, блок отзывов показывает только отзывы, вручную добавленные и проверенные в админке. Если нет и их, блок честно сообщает, что отзывы скоро появятся. Рейтинг 5.0 и любые цифры **не выводятся**, пока не получены из Google.

1. Убедитесь, что у Дины есть подтверждённый профиль **Google Business Profile**.
2. Place ID указывать **не обязательно**: сайт сам находит профиль по названию (`GOOGLE_PLACE_QUERY`, принимается только карточка, где в названии есть «Griman»). Если найдётся не та карточка — укажите Place ID вручную: https://developers.google.com/maps/documentation/places/web-service/place-id → `GOOGLE_PLACE_ID`.
3. https://console.cloud.google.com → новый проект → подключите платёжный аккаунт (Google требует его даже для бесплатного объёма).
4. APIs & Services → Library → **Places API (New)** → Enable.
5. Credentials → Create credentials → API key → **Restrict key**: API restrictions → только *Places API (New)*. Ключ используется только на сервере → `GOOGLE_PLACES_API_KEY`.
6. Данные кэшируются на 6 часов (≈ 4 запроса в сутки на язык) — укладывается в бесплатный месячный лимит Google.

Ограничение Google: API отдаёт не более 5 отзывов. Ссылка «Все отзывы в Google» ведёт на профиль.

## Google Calendar (онлайн-запись)
Встроенная запись показывает свободное время по расписанию из админки, **исключая занятое время в календаре Дины**, и создаёт событие в календаре при записи, переносе и отмене.

1. В том же проекте Google Cloud: Library → **Google Calendar API** → Enable.
2. IAM & Admin → **Service Accounts** → Create (имя `website-booking`) → без ролей → Done.
3. Откройте сервисный аккаунт → Keys → Add key → JSON. Из файла:
   - `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` (вставьте одной строкой, переносы как `\n`). Затем **удалите JSON-файл** с компьютера.
4. В Google Calendar Дины: Настройки календаря → **Открыть доступ** → добавить email сервисного аккаунта → «Внесение изменений в мероприятия».
5. `GOOGLE_CALENDAR_ID` — для основного календаря это email Дины (или ID из «Интеграция календаря»).

Часовые пояса: время слотов хранится в UTC; клиент видит время в своём поясе (определяется автоматически, можно сменить), брокер — в поясе из настроек (по умолчанию America/Winnipeg). Переход на летнее время учитывается.

Без Google Calendar запись тоже работает (по расписанию из админки, без проверки занятости) — но тогда события нужно переносить в календарь вручную из письма (.ics во вложении).

## Альтернатива: Calendly
Если удобнее Calendly: создайте тип события, укажите ссылку в `NEXT_PUBLIC_CALENDLY_URL`. Страница /book покажет виджет Calendly вместо встроенной записи; письма, напоминания и перенос тогда обеспечивает Calendly, а записи не попадают в админку сайта.

## Google Analytics 4
1. https://analytics.google.com → создать ресурс → Web-поток `https://www.dinagriman.ca` → Measurement ID `G-…` → `NEXT_PUBLIC_GA4_ID`.
2. GA4 загружается **только после согласия** посетителя в cookie-баннере. Собственный счётчик просмотров в админке работает без cookie и хранит только «страница + язык + количество за день», без персональных данных.

## Google Search Console
1. https://search.google.com/search-console → Add property.
   - Вариант A (рекомендуется): **Domain** `dinagriman.ca` → TXT-запись у регистратора.
   - Вариант B: URL prefix → HTML tag → значение `content` → `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
2. Sitemaps → `https://www.dinagriman.ca/sitemap.xml`.

## Cloudflare Turnstile (защита форм от спама, бесплатно)
https://dash.cloudflare.com → Turnstile → Add site → домен `dinagriman.ca` → `NEXT_PUBLIC_TURNSTILE_SITE_KEY` и `TURNSTILE_SECRET_KEY`. Без Turnstile работают honeypot-поле и ограничение частоты запросов.

## Facebook
Ссылки на профили задаются в админке (Content → Social). Виджет ленты (Facebook Page Plugin) работает только с **страницей** (Page), не с личным профилем: если такая страница есть — укажите её в `NEXT_PUBLIC_FACEBOOK_PAGE_URL`. Виджет загружается только по клику посетителя (без отслеживания до согласия).
