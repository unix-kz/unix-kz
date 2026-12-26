from sqlalchemy.orm import Session

from app.db.models import Project, Service


INITIAL_SERVICES = [
    {
        "slug": "ai",
        "category": "ai",
        "icon": "Bot",
        "title_ru": "AI и Автоматизация",
        "title_en": "AI & Automation",
        "description_ru": "Создание AI-агентов, подключение готовых языковых моделей (LLM), поиск по документам (RAG) и базовая автоматизация рутинных задач для малого бизнеса.",
        "description_en": "Building AI agents, connecting modern LLMs, document search (RAG), and practical workflow automation for small businesses.",
        "features_ru": [
            "AI-агенты для выполнения рутинных сценариев и обработки заявок",
            "AI-помощники для ответов по вашей базе знаний",
            "Разбор и структурирование текстов и PDF-документов",
            "Автоматизация рутинных операций (таблицы, заявки, почта)",
            "Подключение OpenAI / Gemini API под ваши задачи",
        ],
        "features_en": [
            "AI agents for routine workflows and request handling",
            "AI assistants trained on your knowledge base",
            "Parsing and structuring text & PDF documents",
            "Routine workflow automation (sheets, leads, email)",
            "OpenAI / Gemini API integration for your tasks",
        ],
    },
    {
        "slug": "websites",
        "category": "web",
        "icon": "Code2",
        "title_ru": "Веб-приложения и MVP",
        "title_en": "Web Apps & MVPs",
        "description_ru": "Создание аккуратных веб-приложений, лендингов, небольших сервисов и личных кабинетов для быстрого запуска и проверки идей.",
        "description_en": "Building clean web applications, landing pages, small SaaS tools, and client portals for rapid MVP launches.",
        "features_ru": [
            "Современный интерфейс на Next.js, TypeScript и Tailwind",
            "Серверная часть на Python / FastAPI и SQL-базах",
            "Небольшие личные кабинеты, формы и дашборды",
            "Упаковка в Docker и помощь с запуском в облаке",
        ],
        "features_en": [
            "Modern UI with Next.js, TypeScript, and Tailwind",
            "Python / FastAPI backends with SQL databases",
            "Client portals, forms, and lightweight dashboards",
            "Docker setup and cloud deployment support",
        ],
    },
    {
        "slug": "bots",
        "category": "automation",
        "icon": "MessageSquare",
        "title_ru": "WhatsApp / Telegram Bot",
        "title_en": "WhatsApp / Telegram Bot",
        "description_ru": "Разработка чат-ботов для WhatsApp и Telegram: ответы на частые вопросы, приём заявок, уведомления и отправка данных в таблицы или CRM.",
        "description_en": "Custom chatbots for WhatsApp and Telegram: FAQ replies, order/lead intake, notifications, and syncing with sheets or CRM.",
        "features_ru": [
            "Боты-консультанты в Telegram и WhatsApp",
            "Приём заявок и запись клиентов с уведомлениями",
            "Сохранение данных в Google Sheets, БД или CRM",
            "Подключение AI для живых ответов на вопросы",
        ],
        "features_en": [
            "Assistant bots in Telegram & WhatsApp",
            "Lead intake and client booking with alerts",
            "Syncing data to Google Sheets, DB, or CRM",
            "Optional AI integration for natural replies",
        ],
    },
]

INITIAL_PROJECTS = [
    {
        "slug": "unix-kz-digital-agency",
        "category": "web",
        "title_ru": "Unix.kz — Веб-платформа студии",
        "title_en": "Unix.kz — Studio Web Platform",
        "summary_ru": "Собственный веб-проект нашей студии: двуязычный сайт (RU/EN) с формой заявок, калькулятором сроков и встроенным AI-помощником.",
        "summary_en": "Our own studio web project: a bilingual (RU/EN) site featuring an inquiry form, timeline estimator, and built-in AI assistant.",
        "challenge_ru": "Сделать лёгкий, понятный сайт-визитку и на практике отработать связку Next.js, FastAPI, базы данных PostgreSQL и деплоя.",
        "challenge_en": "Build a clean, practical studio site while practicing a full Next.js, FastAPI, PostgreSQL, and cloud deployment workflow.",
        "solution_ru": "Реализован интерфейс на Next.js + Tailwind CSS с переключением тёмной/светлой темы, API на FastAPI, сохранение заявок в БД и автодеплой через GitHub Actions.",
        "solution_en": "Implemented a Next.js + Tailwind CSS frontend with Dark/Light themes, FastAPI backend, database lead storage, and GitHub Actions CI/CD.",
        "results_ru": [
            "Рабочий сайт с поддержкой RU/EN и тёмной/светлой темы",
            "Форма заявок с сохранением в PostgreSQL и опцией Telegram-уведомлений",
            "Автоматическая проверка тестами и деплой на Vercel + Render",
        ],
        "results_en": [
            "Live bilingual (RU/EN) site with Dark/Light theme switching",
            "Lead form backed by PostgreSQL with optional Telegram alerts",
            "Automated test pipeline and deployment to Vercel + Render",
        ],
        "tech_stack": ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Docker"],
        "external_url": "https://unix-kz.vercel.app/",
    },
    {
        "slug": "awesome-information-systems",
        "category": "web",
        "title_ru": "Awesome Information Systems",
        "title_en": "Awesome Information Systems",
        "summary_ru": "Учебная платформа по информационным системам: программирование, DevOps и автоматизация.",
        "summary_en": "Educational platform for information systems: programming, DevOps, and automation.",
        "challenge_ru": "Собрать разрозненные учебные и рабочие материалы по информационным системам в одном удобном веб-интерфейсе.",
        "challenge_en": "Organize scattered study and reference materials on information systems into a single clean web interface.",
        "solution_ru": "Разработано лёгкое статическое веб-приложение с группировкой по темам и адаптивной вёрсткой, размещённое на GitHub Pages.",
        "solution_en": "Built a lightweight static web app with topic grouping and responsive layout, hosted on GitHub Pages.",
        "results_ru": [
            "Удобная структура разделов и быстрый поиск материалов",
            "Адаптивный интерфейс для десктопа и мобильных устройств",
            "Опубликовано и доступно онлайн на GitHub Pages",
        ],
        "results_en": [
            "Clean section structure for quick reference",
            "Responsive layout for desktop and mobile devices",
            "Published and accessible online via GitHub Pages",
        ],
        "tech_stack": ["Python", "Zensical", "GitHub Actions"],
        "external_url": "https://tony-json.github.io/info.sys/",
    },
    {
        "slug": "ai-agents-document-processing",
        "category": "ai",
        "title_ru": "Прототип: AI-разбор документов",
        "title_en": "Prototype: AI Document Parsing",
        "summary_ru": "R&D-прототип на Python и FastAPI для извлечения текста и ключевых полей из PDF-документов (договоров, счетов) в формат JSON.",
        "summary_en": "R&D prototype built with Python and FastAPI for extracting text and key fields from PDF documents into structured JSON.",
        "challenge_ru": "Изучить на практике, как можно автоматически извлекать реквизиты, даты и суммы из типовых документов, чтобы не переносить их вручную.",
        "challenge_en": "Explore in practice how to automatically extract entities, dates, and amounts from standard documents to reduce manual entry.",
        "solution_ru": "Собран пайплайн обработки: чтение текста из PDF, передача в LLM со строгим JSON-шаблоном и базовая проверка полученных полей на Python.",
        "solution_en": "Built a processing pipeline: PDF text extraction, LLM prompting with a strict JSON schema, and basic Python field validation.",
        "results_ru": [
            "Рабочий прототип преобразования неструктурированного текста в JSON",
            "Отделена логика валидации и проверки обязательных полей",
            "Готовая основа для интеграции с таблицами, БД или Telegram-ботом",
        ],
        "results_en": [
            "Working prototype converting unstructured text into JSON",
            "Separated validation layer for checking required fields",
            "Ready foundation for integrating with spreadsheets, DBs, or Telegram bots",
        ],
        "tech_stack": ["Python", "FastAPI", "LLM API", "OCR", "Docker"],
        "external_url": None,
    },
]


def seed_database(db: Session) -> None:
    """Populate or sync initial services and projects."""
    if db.query(Service).count() == 0:
        for item in INITIAL_SERVICES:
            db.add(Service(**item))
    else:
        slug_migration = {
            "ai-and-automation": "ai",
            "web-and-mobile": "websites",
            "whatsapp-telegram-bot": "bots",
            "custom-integrations": "bots",
        }
        for old_slug, new_slug in slug_migration.items():
            legacy = db.query(Service).filter(Service.slug == old_slug).first()
            if legacy and not db.query(Service).filter(Service.slug == new_slug).first():
                legacy.slug = new_slug

        for item in INITIAL_SERVICES:
            existing = db.query(Service).filter(Service.slug == item["slug"]).first()
            if existing:
                for key, value in item.items():
                    setattr(existing, key, value)

    if db.query(Project).count() == 0:
        for item in INITIAL_PROJECTS:
            db.add(Project(**item))
    else:
        for item in INITIAL_PROJECTS:
            existing = db.query(Project).filter(Project.slug == item["slug"]).first()
            if existing:
                for key, value in item.items():
                    setattr(existing, key, value)

    db.commit()
