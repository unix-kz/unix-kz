# Шпаргалка по сопровождению и деплою Unix.kz

Этот документ поможет самостоятельно управлять проектом, обновлять сайт и при необходимости перенести его на собственный **Ubuntu VPS**.

---

## 1. Как всё устроено (текущая бесплатная облачная схема)

- **GitHub** (`https://github.com/unix-kz/unix-kz`) — хранилище кода. Все изменения отправляются сюда командой `git push`.
- **GitHub Actions** (вкладка **Actions** на GitHub) — автоматическая проверка при каждом `git push` в ветку `main`:
  1. Запускает автотесты бэкенда (`pytest`).
  2. Проверяет TypeScript и сборку фронтенда (`next build`).
  3. Если всё прошло успешно — автоматически вызывает **Render Deploy Hook**, обновляя бэкенд.
- **Vercel** (`https://vercel.com/unix-labs-projects/unix-kz`) — хостинг фронтенда (`https://unix-kz.vercel.app/`). Следит за GitHub и пересобирает сайт автоматически после каждого `git push` в `main`.
- **Render** (`https://dashboard.render.com/`) — хостинг бэкенда (`unix-kz-backend` → `https://unix-kz-backend.onrender.com`) и базы данных (`unix-kz-db`).

---

## 2. Повседневная работа (как вносить изменения)

1. Внесите правки в код локально.
2. (Опционально) Проверьте локально перед отправкой:
   ```bash
   # Тесты бэкенда
   cd backend && PYTHONPATH=. .venv/bin/pytest -v

   # Проверка сборки фронтенда
   cd frontend && npx tsc --noEmit && npm run build
   ```
3. Отправьте изменения на GitHub:
   ```bash
   git add .
   git commit -m "описание изменений"
   git push origin main
   ```
4. Подождите 1–3 минуты — **Vercel** и **Render** обновятся автоматически.

---

## 3. Куда смотреть, если что-то не работает

- **Не обновился сайт после `git push`**:
  - Откройте вкладку **Actions** в репозитории на GitHub. Если есть красный крестик — откройте шаг с ошибкой и посмотрите текст.
  - Проверьте вкладку **Deployments** в панели Vercel.
- **Форма заявки или AI-чат отвечает с задержкой / не отвечает**:
  - На бесплатном тарифе Render сервер «засыпает» через 15 минут простоя; первый запрос пробуждает его за 20–30 секунд.
  - Проверить работоспособность бэкенда можно по адресу: `https://unix-kz-backend.onrender.com/health` (ожидается `{"status":"ok","service":"unix-kz-backend"}`).

---

## 4. Важно: база данных на Render через 30 дней

Бесплатная PostgreSQL база `unix-kz-db` на Render хранится **30 дней** (до 23 января 2027). Чтобы не потерять заявки:

1. Зарегистрируйтесь на **Neon** (`https://neon.tech`) — там есть бессрочный бесплатный тариф PostgreSQL.
2. Создайте проект и скопируйте строку подключения `DATABASE_URL`.
3. В панели **Render → `unix-kz-backend` → Environment** замените `DATABASE_URL` на строку от Neon и нажмите **Save Changes**.

Там же (в **Environment** на Render) можно в любой момент добавить:
- `LLM_API_KEY` — для работы AI-консультанта через OpenAI или Gemini API.
- `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` — для мгновенных уведомлений о новых заявках в Telegram.

---

## 5. Перенос и развёртывание на собственном Ubuntu VPS

Когда вы будете готовы перенести проект на собственный сервер **Ubuntu (22.04 / 24.04)**, ничего в коде переписывать не нужно — всё уже упаковано в `docker-compose.yml`.

### Шаг 1. Подготовка сервера (Docker + Git + Firewall)

Подключитесь к VPS по SSH и установите Docker и Docker Compose:

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y ca-certificates curl git ufw

# Установка Docker (официальный скрипт)
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
newgrp docker

# Проверка
docker --version
docker compose version
```

Откройте порты для HTTP/HTTPS и SSH в фаерволе:

```bash
sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### Шаг 2. Клонирование проекта и настройка `.env`

```bash
git clone https://github.com/unix-kz/unix-kz.git
cd unix-kz
cp .env.example .env
nano .env
```

В файле `.env` укажите ваш реальный домен (например, `unix.kz`):

```env
DATABASE_URL=sqlite:///./data/unix_agency.db
CORS_ORIGINS=https://unix.kz,https://www.unix.kz
NEXT_PUBLIC_API_URL=https://api.unix.kz

# По желанию:
LLM_PROVIDER=auto
LLM_API_KEY=
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

*(Если настроить проксирование `/api` через один домен `https://unix.kz`, то `NEXT_PUBLIC_API_URL=https://unix.kz` и `CORS_ORIGINS=https://unix.kz`.)*

### Шаг 3. Запуск контейнеров

```bash
docker compose up -d --build
```

Проверка, что оба контейнера работают:

```bash
docker compose ps
curl http://localhost:8000/health
```

### Шаг 4. Настройка домена и бесплатного HTTPS (Caddy)

Самый простой способ подключить домен `unix.kz` с автоматическим SSL-сертификатом Let's Encrypt — установить **Caddy**:

```bash
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt update && sudo apt install -y caddy
```

Отредактируйте `/etc/caddy/Caddyfile`:

```caddyfile
unix.kz, www.unix.kz {
    reverse_proxy localhost:3000
}

api.unix.kz {
    reverse_proxy localhost:8000
}
```

Перезапустите Caddy:

```bash
sudo systemctl restart caddy
```

В DNS-настройках вашего домена (`unix.kz`) добавьте A-записи (`@`, `www`, `api`), указывающие на IP-адрес вашего VPS. Caddy сам получит и будет продлевать SSL-сертификаты.

### Шаг 5. Как обновлять проект на VPS вручную

```bash
cd ~/unix-kz
git pull origin main
docker compose up -d --build
```

### (Опционально) Автодеплой на VPS при `git push`

Если захотите, чтобы VPS сам обновлялся после каждого `git push`, в **GitHub → Settings → Secrets and variables → Actions** добавьте `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, а в `.github/workflows/ci.yml` замените шаг `deploy-backend` на SSH-подключение с командой `cd ~/unix-kz && git pull origin main && docker compose up -d --build`.
