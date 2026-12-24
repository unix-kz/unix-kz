# Unix.kz — Digital Agency

Веб-приложение цифрового агентства **Unix.kz**, специализирующегося на создании веб-приложений, решениях на основе искусственного интеллекта и автоматизации рутинных бизнес-задач.

## Возможности

- **Двуязычный интерфейс (RU / EN)** с мгновенным переключением языка в шапке.
- **Тёмная и светлая темы** (`Dark Tech` по умолчанию + переключатель на `Light`).
- **Витрина услуг и портфолио**:
  - Услуги: *AI и Автоматизация*, *Веб и Мобильная разработка*, *Системная интеграция и API*.
  - Проекты с фильтрацией по категориям и детальными страницами кейсов (`/projects/[slug]`).
- **Интерактивный калькулятор проекта**: расчёт ориентировочного бюджета, сроков и рекомендуемого стека с передачей параметров в форму заявки.
- **Обработка заявок**: сохранение лидов в БД (SQLite / PostgreSQL) и опциональная отправка уведомлений в Telegram.
- **Гибридный AI-консультант**: работает с OpenAI-совместимым или Gemini API (через `.env`), а при отсутствии ключа автоматически переключается на встроенный интеллектуальный fallback-режим.

## Технологический стек

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Python 3, FastAPI, SQLAlchemy, Pydantic Settings, HTTPX
- **База данных**: SQLite (по умолчанию) или PostgreSQL через `DATABASE_URL`
- **Инфраструктура**: Docker, Docker Compose

## Структура проекта

```text
.
├── backend/
│   ├── app/
│   │   ├── api/routes/        # Эндпоинты: services, projects, estimate, leads, chat
│   │   ├── core/              # Конфигурация приложения
│   │   ├── db/                # Модели SQLAlchemy и начальное наполнение (seed)
│   │   ├── schemas/           # Pydantic-схемы
│   │   ├── services/          # AI-ассистент, калькулятор, Telegram-уведомления
│   │   └── main.py            # Точка входа FastAPI
│   ├── tests/                 # Автотесты pytest
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/               # Страницы Next.js (/, /projects/[slug])
│   │   ├── components/        # UI-компоненты и провайдеры темы/языка
│   │   └── lib/               # API-клиент, типы, словарь переводов (RU/EN)
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── .env.example
```

## Быстрый старт

### 1. Через Docker Compose (рекомендуется)

```bash
cp .env.example .env
docker compose up --build
```

После запуска:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- Swagger-документация API: `http://localhost:8000/docs`

### 2. Локальный запуск без Docker

**Backend:**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

### 3. Бесплатный деплой в облако (Vercel + Render/Koyeb + Neon)

1. **База данных (Neon / Supabase)**: создайте бесплатную PostgreSQL-базу и скопируйте строку подключения `DATABASE_URL`.
2. **Backend (Render / Koyeb)**: подключите репозиторий, выберите `render.yaml` (или `backend/Dockerfile`) и задайте `DATABASE_URL` и `CORS_ORIGINS` (URL вашего фронтенда на Vercel).
3. **Frontend (Vercel)**: импортируйте репозиторий с корневой папкой `frontend` и задайте `NEXT_PUBLIC_API_URL` (URL вашего бэкенда).

## Переменные окружения

Скопируйте `.env.example` в `.env` и при необходимости заполните параметры:

| Переменная | Описание | По умолчанию |
| --- | --- | --- |
| `DATABASE_URL` | Строка подключения к БД (SQLite или PostgreSQL) | `sqlite:///./data/unix_agency.db` |
| `CORS_ORIGINS` | Разрешённые домены для CORS | `http://localhost:3000,http://127.0.0.1:3000` |
| `LLM_PROVIDER` | Провайдер AI: `auto`, `openai`, `gemini`, `fallback` | `auto` |
| `LLM_API_KEY` | API-ключ для LLM (если пуст — работает `fallback`) | `""` |
| `LLM_BASE_URL` | Базовый URL для OpenAI-совместимого API | `https://api.openai.com/v1` |
| `LLM_MODEL` | Модель LLM | `gpt-4o-mini` |
| `TELEGRAM_BOT_TOKEN` | Токен Telegram-бота для уведомлений о заявках | `""` |
| `TELEGRAM_CHAT_ID` | ID чата/канала для уведомлений | `""` |
| `NEXT_PUBLIC_API_URL` | URL бэкенда для фронтенда | `http://localhost:8000` |

## Основные API-эндпоинты

- `GET /health` — проверка состояния сервиса
- `GET /api/services` — список услуг агентства
- `GET /api/projects` — список проектов (поддерживает фильтр `?category=ai|web`)
- `GET /api/projects/{slug}` — детальная информация о проекте
- `POST /api/estimate` — расчёт стоимости и сроков проекта
- `POST /api/leads` — создание заявки и отправка уведомления в Telegram
- `POST /api/chat` — диалог с AI-консультантом

## Тестирование и сборка

**Backend (pytest):**

```bash
cd backend
PYTHONPATH=. .venv/bin/pytest -v
```

**Frontend (TypeScript + Next.js build):**

```bash
cd frontend
npx tsc --noEmit && npm run build
```

## Сопровождение и перенос на VPS

Подробная шпаргалка по работе с GitHub, Vercel, Render, замене БД на Neon и пошаговому развёртыванию на собственном **Ubuntu VPS** находится в файле [MAINTENANCE.md](./MAINTENANCE.md).
