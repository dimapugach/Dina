# 7. Деплой на Vercel и подключение dinagriman.ca

## Подготовка
1. Создайте приватный репозиторий на GitHub и загрузите проект (файлы `.env*` в репозиторий не попадают — они в `.gitignore`).
2. Выполните DATABASE.md и EMAIL.md.

## Vercel
1. https://vercel.com → **Add New → Project** → импорт репозитория. Framework: Next.js (определится сам).
2. **Settings → Environment Variables**: добавьте все переменные из `.env.example` для Production (и Preview, если нужно). Сгенерируйте `CRON_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"
```
3. Deploy. Проверьте сайт на адресе `*.vercel.app`.
4. Settings → **Functions** → регион: `yul1` (Монреаль) — ближе к базе в Canada (Central).
5. Тариф: для коммерческого сайта Vercel требует **Pro**; он же нужен для ежечасного cron.

## Домен dinagriman.ca
1. Vercel → Project → Settings → **Domains** → добавьте `www.dinagriman.ca` (основной) и `dinagriman.ca` (с перенаправлением на www).
2. У регистратора домена создайте записи, **которые покажет Vercel** (обычно `A @ → 76.76.21.21` и `CNAME www → cname.vercel-dns.com`, но используйте точные значения со страницы Vercel).
3. **Не удаляйте** MX/TXT записи почты, если Дина использует почту на этом домене.
4. SSL-сертификат Vercel выпустит автоматически.
   > При проверке текущий сайт dinagriman.ca отдавал самоподписанный сертификат, истёкший в 2018 г. — после переноса на Vercel проблема исчезнет.
5. В `NEXT_PUBLIC_SITE_URL` должен быть `https://www.dinagriman.ca`; в Supabase → Auth → URL Configuration — тот же адрес.

## Если со старого сайта были ссылки
Добавьте перенаправления старых URL в `next.config.ts` → `redirects()`, чтобы не потерять позиции в Google.

## Чек-лист после запуска
- [ ] Главная открывается на EN/RU/HE, переключатель языка запоминает выбор, иврит справа налево.
- [ ] Отправить тестовую заявку → она в Admin → Leads, брокер получил уведомление, клиент — подтверждение.
- [ ] Отправить Travel / Visitors / Super Visa / Contact формы.
- [ ] Записаться на консультацию → событие в Google Calendar, письмо с .ics; перенести и отменить по ссылке из письма.
- [ ] Admin: вход + 2FA, смена статуса заявки, экспорт CSV, отправка отчёта вручную.
- [ ] Vercel → Settings → Cron Jobs: три задачи активны.
- [ ] Search Console: sitemap принят. PageSpeed Insights: мобильная версия.
- [ ] Заполнены подтверждённые контакты (Admin → Content) и сняты пометки «to be confirmed».
- [ ] Юридические тексты проверены и обновлены (см. TO-CONFIRM.md).
