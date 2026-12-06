# 4. База данных (Supabase)

## Создание проекта
1. Зарегистрируйтесь на https://supabase.com → **New project**. Регион: **Canada (Central)** — данные клиентов остаются в Канаде (важно для PIPEDA и доверия клиентов).
2. Сохраните пароль базы в менеджере паролей.

## Применение схемы
1. Supabase → **SQL Editor** → New query.
2. Вставьте содержимое `supabase/migrations/0001_init.sql` целиком → **Run**.
   Будут созданы таблицы, роли, политики безопасности (RLS), функции, bucket `media` для фото и настройки по умолчанию.
   (Альтернатива — Supabase CLI: `supabase link` и `supabase db push`.)

## Ключи → переменные окружения
Project Settings → **API**:
- `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
- `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (**секрет**, только на сервере/в Vercel, никогда в коде)

Сгенерируйте ключ шифрования и соль:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```
Результат → `DATA_ENCRYPTION_KEY`. Повторите команду → `IP_HASH_SALT`.
> ⚠️ Потеря `DATA_ENCRYPTION_KEY` = невозможность прочитать сообщения клиентов. Сохраните его в менеджере паролей. Не меняйте его после запуска.

## Настройки Auth
Authentication → **Sign In / Providers**:
- **Отключите** «Allow new users to sign up» — сотрудники добавляются только приглашением.
- Email provider — включён.

Authentication → **URL Configuration**:
- Site URL: `https://www.dinagriman.ca`
- Redirect URLs: `https://www.dinagriman.ca/admin/auth/set-password` (и `http://localhost:3000/admin/auth/set-password` для разработки)

Authentication → **Multi-Factor** — TOTP включён (по умолчанию). Двухфакторная аутентификация **обязательна**: без неё ни панель, ни база (политики RLS проверяют `aal2`) не отдают данные.

Authentication → **SMTP Settings** (рекомендуется): подключите SMTP Resend, чтобы письма-приглашения и сброс пароля шли с вашего домена (см. EMAIL.md).

## Первый владелец (Owner)
1. Authentication → Users → **Add user → Create new user**: email Дины, надёжный пароль (≥ 12 символов), отметьте *Auto Confirm User*.
2. SQL Editor:
```sql
insert into public.staff (user_id, email, full_name, role)
select id, email, 'Dina Griman', 'owner' from auth.users where email = 'EMAIL_ДИНЫ';
```
3. Откройте `/admin/login`, войдите, отсканируйте QR-код в Google Authenticator / 1Password / Authy и введите код.

Остальных сотрудников добавляйте из админки: **Users & roles → Invite**.

## Роли
| Роль | Доступ |
|---|---|
| owner | всё, включая пользователей |
| admin | заявки, экспорт CSV, удаление заявок, настройки, аудит, отчёты |
| editor | контент, фото, отзывы, статьи, переводы, статусы заявок и консультаций |
| viewer | только просмотр заявок и консультаций |

## Резервное копирование
- **Supabase Pro**: ежедневные автоматические бэкапы (7 дней); опционально Point-in-Time Recovery (платное дополнение).
- На **бесплатном** плане автоматических бэкапов нет, а проект «засыпает» после недели без активности — для рабочего сайта нужен Pro.
- Дополнительно (рекомендуется раз в месяц): экспорт заявок в CSV из админки или `pg_dump` через Supabase CLI в зашифрованное хранилище.

## Хранение данных (retention)
Еженедельная задача `/api/cron/retention` удаляет: закрытые/завершённые заявки и прошедшие консультации старше N месяцев (по умолчанию 24), журнал аудита старше 36 месяцев, служебные записи rate-limit. Сроки задаются в Admin → Settings. Согласуйте сроки с требованиями регулятора и MGA.
