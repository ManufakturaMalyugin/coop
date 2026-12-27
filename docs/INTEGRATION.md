# Интеграция анкеты сотрудничества (cooperation) — для разработчиков solorussia.com

Клиентская часть формирует **PDF в браузере** (pdfmake, шрифт Roboto с кириллицей) и отправляет на сервер **`multipart/form-data`**.

Дизайн анкеты в HTML не меняется; логика в JS-модулях `cooperation-*.js`.

## Конфигурация на фронте

Файл `cooperation/cooperation-api.js`:

```javascript
window.COOPERATION_API_URL = "https://solorussia.com/api/cooperation/submit.php";
```

Пока URL пустой — отправка не выполняется, пользователь может скачать PDF кнопкой **«Скачать PDF (тест)»**.

## Запрос на сервер

**Метод:** `POST`  
**Content-Type:** `multipart/form-data`

| Поле | Тип | Описание |
|------|-----|----------|
| `payload` | string (JSON) | Структурированные данные анкеты |
| `lang` | string | `ru` |
| `submittedAt` | string | ISO 8601 (UTC), дублируется из JSON |
| `pdf` | file | PDF-файл, имя как в браузере: `SOLO-cooperation-…-YYYY-MM-DD.pdf` |

Рекомендуется дополнительно:

- CSRF-токен (отдельное поле или заголовок) — подключить на стороне сайта;
- honeypot: в форме поле `website` должно оставаться пустым;
- rate limiting по IP / сессии.

## Формат `payload` (JSON)

Пример (сокращённо):

```json
{
  "lang": "ru",
  "submittedAt": "2026-12-02T12:00:00.000Z",
  "consent": true,
  "orgName": "…",
  "organizerName": "…",
  "organizerEmail": "…",
  "tournamentName": "…",
  "gymType": "rhythmic",
  "adOptions": ["logo-venue", "banners"],
  "plannedTournaments": [
    {
      "name": "Турнир 1",
      "dates": "март 2026",
      "participants": "120",
      "geography": "Москва, МО"
    }
  ],
  "summitAttendance": "maybe"
}
```

### Динамические турниры

В HTML имена полей:  
`plannedTournamentName_1`, `plannedTournamentDates_1`, …  
При сборе они нормализуются в массив **`plannedTournaments`** (объекты `name`, `dates`, `participants`, `geography`).

### Перечисления (enum)

Радиокнопки передают **машинные** значения (`yes`, `no`, `club`, `rhythmic` и т.д.). Человекочитаемые подписи — в PDF на клиенте и в справочнике в `cooperation-form-data.js` (`ENUM`).

### Чекбоксы рекламы

Поле `adOptions` — **массив строк** (значения `value` чекбоксов).

### Обязательные поля (фронт)

`orgName`, `organizerName`, `organizerEmail`, `tournamentName`, `consent`.  
Серверу следует проверить те же и при необходимости расширить список.

## Ожидаемые ответы сервера

### Успех — HTTP 200

```json
{
  "ok": true,
  "submissionId": "uuid-or-numeric-id"
}
```

Фронт показывает сообщение об успешной отправке.

### Ошибка валидации — HTTP 422

```json
{
  "ok": false,
  "error": "validation_failed",
  "message": "Текст для пользователя",
  "fields": {
    "organizerEmail": "invalid_email"
  }
}
```

### Прочие ошибки — HTTP 4xx/5xx

```json
{
  "ok": false,
  "error": "server_error",
  "message": "Краткое описание"
}
```

Фронт выводит `message` в блок `#coopFormError`.

## Рекомендуемая серверная обработка (PHP, контур ответственности команды сайта)

1. Проверка метода, размера тела, honeypot, CSRF.
2. Парсинг `payload` → JSON decode + серверная валидация.
3. Сохранение JSON и PDF (файловая система или БД).
4. Отправка письма с вложением PDF на ящик SOLO.
5. Ответ JSON клиенту.

Клиент **не** шлёт письма сам; он только передаёт готовый PDF и JSON.

## Локальная проверка без сервера

1. Открыть `cooperation/index.html` (лучше через локальный static server, не `file://`, из‑за fetch SVG логотипа).
2. Заполнить анкету (можно частично).
3. **Скачать PDF (тест)** — проверить кириллицу, разделы, переносы, нумерацию страниц.
4. **Отправить анкету** — при пустом `COOPERATION_API_URL` показывается подсказка об отсутствии endpoint.

## Файлы модуля

| Файл | Назначение |
|------|------------|
| `cooperation-form-data.js` | Сбор FormData → JSON, подписи разделов RU/EN |
| `cooperation-pdf.js` | Генерация PDF (pdfmake) |
| `cooperation-submit.js` | FormData на сервер |
| `cooperation-api.js` | URL API |
| `vendor/pdfmake/*` | pdfmake + vfs (Roboto) |
| `assets/solo-logo.svg` | Логотип в PDF |

## Будущее: БД и админка

Рекомендуемая таблица: `id`, `lang`, `submitted_at`, `organizer_email`, `tournament_name`, `payload_json`, `pdf_path`, `ip_hash`, `status`.

Админка — список, просмотр JSON, скачивание PDF (авторизация сайта).