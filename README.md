# Dina Griman — Licensed Insurance Broker · сайт dinagriman.ca

Многоязычный сайт (EN / RU / HE с RTL) с заявками, онлайн-записью, админ-панелью с 2FA, блогом, калькулятором и автоматическими уведомлениями.

**Стек:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · примитивы в стиле shadcn/ui (cva + Radix-style Slot) · Lucide · Framer Motion · Supabase (Postgres + Auth + Storage) · Resend · Google Calendar API · Google Places API · Vercel.

> ⚠️ Сайт содержит **только подтверждённые данные** из брифа. Всё, что требует подтверждения (телефон, email, адрес, номера лицензий, фото, отзывы, юридические тексты), показано как «to be confirmed» или скрыто — см. [docs/TO-CONFIRM.md](docs/TO-CONFIRM.md).

## Документация

| # | Документ | Содержание |
|---|---|---|
| 1–3 | этот файл | структура проекта, исходники, запуск |
| 4 | [docs/DATABASE.md](docs/DATABASE.md) | Supabase: база, первый владелец, 2FA, бэкапы |
| 5 | [docs/EMAIL.md](docs/EMAIL.md) | Resend: домен, письма, напоминания, отчёты |
| 6 | [docs/GOOGLE.md](docs/GOOGLE.md) | Google Reviews, Google Calendar, Calendly, GA4, Search Console, Turnstile |
| 7 | [docs/DEPLOY.md](docs/DEPLOY.md) | деплой на Vercel и подключение dinagriman.ca |
| 8 | [docs/SERVICES.md](docs/SERVICES.md) | платные и бесплатные сервисы |
| 9 | [docs/TO-CONFIRM.md](docs/TO-CONFIRM.md) | неподтверждённые данные, требующие согласования |
| 10 | [docs/ADMIN-GUIDE.md](docs/ADMIN-GUIDE.md) | инструкция по админ-панели |
| — | [docs/SECURITY.md](docs/SECURITY.md) | безопасность и конфиденциальность (PIPEDA, CASL) |

## 1. Структура проекта

```
dinagriman-site/
├─ .env.example              ← все переменные окружения с описанием (скопировать в .env.local)
├─ next.config.ts            ← заголовки безопасности (CSP, HSTS, X-Frame-Options…), noindex для /admin
├─ vercel.json               ← расписание cron: напоминания, отчёты, удаление старых данных
├─ scripts/check-i18n.mjs    ← проверка, что RU/HE переводы содержат все ключи EN
├─ supabase/migrations/0001_init.sql ← вся схема БД, RLS-политики, функции, хранилище фото
├─ docs/                     ← инструкции (см. таблицу выше)
└─ src/
   ├─ proxy.ts               ← (бывший middleware) выбор языка, запоминание, защита /admin
   ├─ app/
   │  ├─ [locale]/           ← публичный сайт: /en, /ru, /he
   │  │  ├─ page.tsx                 главная
   │  │  ├─ about/                   о Дине
   │  │  ├─ insurance/ + [slug]/     обзор и 7 страниц услуг
   │  │  ├─ calculator/              калькулятор потребности в страховании жизни
   │  │  ├─ quote/ + [variant]/      многошаговая заявка + Travel / Visitors / Super Visa
   │  │  ├─ book/ + manage/          онлайн-запись, перенос/отмена по ссылке из письма
   │  │  ├─ faq/  blog/ + [slug]/    FAQ, блог с поиском и категориями
   │  │  ├─ contact/                 контакты (карта — только с подтверждённым адресом)
   │  │  ├─ legal/[doc]/             Privacy, Terms, Disclaimer, Cookies
   │  │  └─ layout.tsx, opengraph-image.tsx, not-found.tsx, error.tsx
   │  ├─ admin/              ← админ-панель (EN): login, mfa, auth/set-password, (panel)/…
   │  │  └─ actions.ts               все серверные действия админки (с проверкой роли и аудитом)
   │  ├─ api/                ← leads, contact, booking (+slots, manage), track, admin/export, cron/*
   │  ├─ sitemap.ts robots.ts manifest.ts icon.svg globals.css
   ├─ components/            ← layout (header, footer, mobile-bar, cookie-consent), forms, sections, ui
   ├─ content/               ← тексты: services.ts (7 услуг × 3 языка), faq.ts, blog.ts (7 статей), legal.ts
   └─ lib/                   ← i18n, supabase, email, google, booking, crypto, validation, seo, reports…
```

## 2. Исходные файлы

Все исходники находятся в этой папке (`src/`, `supabase/`, `scripts/`). Тексты интерфейса — `src/lib/i18n/dictionaries/{en,ru,he}.ts`; тексты услуг, FAQ, статей и юридических страниц — `src/content/`. Любой текст интерфейса также можно изменить из админки (Translations) без программиста.

## 3. Запуск

Требуется Node.js ≥ 20.9.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Откройте http://localhost:3000 — сайт перенаправит на нужный язык.

Без заполненных переменных сайт полностью работает как витрина, а формы **честно сообщают**, что отправка пока не подключена (HTTP 503) — успешная отправка никогда не имитируется. Чтобы заработали заявки, запись и админка, выполните [docs/DATABASE.md](docs/DATABASE.md) и [docs/EMAIL.md](docs/EMAIL.md).

Проверки перед публикацией:

```bash
npm run typecheck
```

```bash
npm run check:i18n
```

```bash
npm run build
```

### Что было протестировано
- Сборка production и проверка типов TypeScript — без ошибок.
- Автоматический обход всех внутренних ссылок на EN/RU/HE (90 страниц) — все отвечают 200, битых ссылок нет; 404 для несуществующих страниц.
- Формы: пошаговая валидация на клиенте, серверная валидация (422), отказ запросов с чужого домена (400), честный ответ 503 без подключённой БД.
- RTL для иврита (`dir="rtl"`), запоминание языка (cookie), отсутствие горизонтальной прокрутки на iPhone-размере на ключевых страницах.
- Заголовки безопасности (CSP, HSTS, X-Frame-Options: DENY) присутствуют.
- **Не протестировано в этой среде** (нужны реальные ключи): реальная запись в Supabase, отправка писем Resend, Google Calendar/Places, вход в админку с 2FA. Проверьте по чек-листу в [docs/DEPLOY.md](docs/DEPLOY.md#чек-лист-после-запуска).
