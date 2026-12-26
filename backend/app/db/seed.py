from sqlalchemy.orm import Session

from app.db.models import Project, Service


INITIAL_SERVICES = [
    {
        "slug": "ai-and-automation",
        "category": "ai",
        "icon": "Bot",
        "title_ru": "AI и Автоматизация",
        "title_en": "AI & Automation",
        "description_ru": "Внедрение LLM-агентов, интеллектуальная обработка документов, автоматизация рутинных бизнес-процессов и интеграция нейросетей в ваши сервисы.",
        "description_en": "Deployment of LLM agents, intelligent document processing, workflow automation, and custom neural network integrations.",
        "features_ru": [
            "AI-агенты для обработки документов и заявок",
            "RAG-системы по корпоративной базе знаний",
            "Автоматизация рутинных операций (CRM, ERP, Telegram)",
            "Голосовые и текстовые ассистенты 24/7",
        ],
        "features_en": [
            "AI agents for document & ticket processing",
            "RAG systems over corporate knowledge bases",
            "Routine workflow automation (CRM, ERP, Telegram)",
            "24/7 text and voice AI assistants",
        ],
    },
    {
        "slug": "web-and-mobile",
        "category": "web",
        "icon": "Code2",
        "title_ru": "Веб и Мобильная разработка",
        "title_en": "Web & Mobile Development",
        "description_ru": "Проектирование и разработка высоконагруженных веб-приложений, SaaS-платформ, личных кабинетов и кроссплатформенных мобильных продуктов.",
        "description_en": "Architecture and engineering of high-load web applications, SaaS platforms, client portals, and cross-platform mobile apps.",
        "features_ru": [
            "Next.js, TypeScript и современный UI/UX",
            "Высокопроизводительные API на Python / FastAPI",
            "Личные кабинеты, дашборды и B2B-порталы",
            "Docker, CI/CD и облачная инфраструктура",
        ],
        "features_en": [
            "Next.js, TypeScript, and modern UI/UX",
            "High-performance Python / FastAPI backends",
            "Client portals, dashboards, and B2B platforms",
            "Docker, CI/CD, and cloud-native deployment",
        ],
    },
    {
        "slug": "whatsapp-telegram-bot",
        "category": "automation",
        "icon": "MessageSquare",
        "title_ru": "WhatsApp / Telegram Bot",
        "title_en": "WhatsApp / Telegram Bot",
        "description_ru": "Разработка умных чат-ботов и AI-менеджеров для WhatsApp и Telegram: автоответы 24/7, приём заказов, запись клиентов и интеграция с CRM.",
        "description_en": "Custom chatbots and AI sales/support assistants for WhatsApp and Telegram: 24/7 instant replies, order intake, booking, and CRM sync.",
        "features_ru": [
            "AI-консультанты в WhatsApp и Telegram 24/7",
            "Приём заявок, оплат и онлайн-запись клиентов",
            "Интеграция с AmoCRM, Bitrix24, 1С и Google Sheets",
            "Рассылки, уведомления и сценарии автоворонок",
        ],
        "features_en": [
            "24/7 AI assistants in WhatsApp & Telegram",
            "Order intake, payments, and client booking",
            "AmoCRM, Bitrix24, ERP, and Google Sheets sync",
            "Automated notifications, broadcasts, and funnels",
        ],
    },
]

INITIAL_PROJECTS = [
    {
        "slug": "unix-kz-digital-agency",
        "category": "web",
        "title_ru": "Unix.kz — Digital Agency App",
        "title_en": "Unix.kz — Digital Agency App",
        "summary_ru": "Флагманская платформа цифрового агентства с гибридным AI-ассистентом, интерактивным калькулятором стоимости и автоматизацией лидов.",
        "summary_en": "Flagship digital agency platform featuring a hybrid AI assistant, interactive project estimator, and automated lead routing.",
        "challenge_ru": "Создать быструю, технологичную витрину агентства, которая не просто рассказывает об услугах, но и сразу демонстрирует компетенции в AI и веб-разработке.",
        "challenge_en": "Build a fast, high-tech agency platform that goes beyond static brochures by demonstrating AI and web engineering capabilities live.",
        "solution_ru": "Реализован двуязычный интерфейс на Next.js + Tailwind CSS с поддержкой Dark/Light тем, бэкендом на FastAPI, калькулятором оценки и гибридным AI-чатом.",
        "solution_en": "Engineered a bilingual Next.js + Tailwind CSS frontend with Dark/Light themes, FastAPI backend, project estimator, and hybrid AI assistant.",
        "results_ru": [
            "Время первичной квалификации лида сокращено до 2 минут",
            "Мгновенный расчёт ориентировочного бюджета и сроков",
            "Полная контейнеризация через Docker Compose",
        ],
        "results_en": [
            "Initial lead qualification reduced to under 2 minutes",
            "Instant budget and timeline estimation",
            "Full containerization via Docker Compose",
        ],
        "tech_stack": ["Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Docker"],
        "external_url": "https://unix-kz.vercel.app/",
    },
    {
        "slug": "awesome-information-systems",
        "category": "web",
        "title_ru": "Awesome Information Systems",
        "title_en": "Awesome Information Systems",
        "summary_ru": "Веб-приложение и структурированный каталог современных информационных систем, архитектурных паттернов и корпоративных решений.",
        "summary_en": "Web application and curated directory of modern information systems, architectural patterns, and enterprise tooling.",
        "challenge_ru": "Систематизировать разрозненные инструменты для построения информационных систем в удобном интерактивном интерфейсе с быстрым поиском.",
        "challenge_en": "Organize fragmented information system tools and resources into a clean, searchable interactive web experience.",
        "solution_ru": "Разработано лёгкое и быстрое веб-приложение с категоризацией, адаптивной вёрсткой и мгновенной фильтрацией разделов.",
        "solution_en": "Built a fast, lightweight web application with structured categorization, responsive layout, and instant filtering.",
        "results_ru": [
            "Быстрый доступ к проверенным архитектурным решениям",
            "Высокая скорость загрузки и отзывчивый интерфейс",
            "Удобная навигация по доменам информационных систем",
        ],
        "results_en": [
            "Rapid access to vetted architectural solutions",
            "Sub-second load times and responsive UX",
            "Intuitive navigation across information system domains",
        ],
        "tech_stack": ["TypeScript", "React", "Modern Web", "UI/UX"],
        "external_url": "https://tony-json.github.io/info.sys/",
    },
    {
        "slug": "ai-agents-document-processing",
        "category": "ai",
        "title_ru": "AI-агенты для обработки документов",
        "title_en": "AI Agents for Document Processing",
        "summary_ru": "Мультиагентная система на базе LLM и OCR для автоматического извлечения данных из договоров, счетов и накладных с валидацией в ERP.",
        "summary_en": "Multi-agent LLM and OCR pipeline for automated extraction, classification, and ERP validation of contracts and invoices.",
        "challenge_ru": "Сотрудники тратили десятки часов в неделю на ручную проверку PDF-документов, сверку реквизитов и перенос позиций в учётную систему.",
        "challenge_en": "Teams spent dozens of hours weekly manually reviewing PDF documents, verifying entities, and entering line items into ERP.",
        "solution_ru": "Создан конвейер AI-агентов на Python и FastAPI: классификация документа, извлечение структурированного JSON, проверка по бизнес-правилам и отправка в ERP.",
        "solution_en": "Built a Python + FastAPI multi-agent pipeline: document classification, structured JSON extraction, business-rule validation, and ERP sync.",
        "results_ru": [
            "Сокращение ручного труда на обработку документов на 85%",
            "Точность извлечения ключевых полей свыше 97%",
            "Обработка пакета из 100 документов менее чем за 3 минуты",
        ],
        "results_en": [
            "85% reduction in manual document processing time",
            "Over 97% accuracy on key field extraction",
            "Batch of 100 documents processed in under 3 minutes",
        ],
        "tech_stack": ["Python", "FastAPI", "LLM Agents", "OCR", "PostgreSQL", "Docker"],
        "external_url": None,
    },
]


def seed_database(db: Session) -> None:
    """Populate initial services and projects if tables are empty."""
    if db.query(Service).count() == 0:
        for item in INITIAL_SERVICES:
            db.add(Service(**item))
    else:
        legacy_service = (
            db.query(Service).filter(Service.slug == "custom-integrations").first()
        )
        if legacy_service:
            bot_service = INITIAL_SERVICES[2]
            for key, value in bot_service.items():
                setattr(legacy_service, key, value)

    if db.query(Project).count() == 0:
        for item in INITIAL_PROJECTS:
            db.add(Project(**item))
    else:
        agency_project = (
            db.query(Project).filter(Project.slug == "unix-kz-digital-agency").first()
        )
        if agency_project and not agency_project.external_url:
            agency_project.external_url = "https://unix-kz.vercel.app/"

    db.commit()
