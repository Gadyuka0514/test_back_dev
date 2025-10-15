# Event Booking System

Система бронирования мест на мероприятия с аутентификацией пользователей.

## Технологии

### Backend

- Node.js
- TypeScript
- Express.js
- PostgreSQL
- JWT для аутентификации
- bcryptjs для хеширования паролей

### Frontend

- React 18
- TypeScript
- Material-UI (MUI)
- React Router
- Axios
- date-fns

## Основные возможности

- Регистрация и авторизация пользователей
- Просмотр всех доступных мероприятий
- Бронирование мест на мероприятия
- Отмена бронирования
- Просмотр личных мероприятий (прошедшие, текущие, предстоящие)
- Защита от двойного бронирования одним пользователем
- Отслеживание доступных мест
- Адаптивный дизайн

## Установка и запуск

### Предварительные требования

- Node.js (версия 18 или выше)
- PostgreSQL (версия 12 или выше)
- npm

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd event-booking-system
```

### 2. Установка зависимостей

Установка зависимостей для backend:

```bash
cd backend
npm install
```

Установка зависимостей для frontend:

```bash
cd ../frontend
npm install
cd ..
```

### 3. Настройка базы данных PostgreSQL

Создайте базу данных PostgreSQL:

```bash
psql -U postgres
CREATE DATABASE event_booking;
\q
```

### 4. Настройка переменных окружения

Создайте файл `.env` в папке `backend/` на основе `.env.example`:

```env
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=event_booking
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

### 5. Запуск миграций и seed данных

Выполните миграции для создания таблиц:

```bash
npm run migrate
```

Заполните базу данных тестовыми данными:

```bash
npm run seed
```

### 6. Запуск приложения

Для запуска в режиме разработки (backend + frontend одновременно):

```bash
npm run dev
```

Или запустите backend и frontend отдельно:

Backend (порт 5000):

```bash
npm run server
```

Frontend (порт 3000):

```bash
npm run client
```

### 7. Доступ к приложению

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Тестовые данные

После выполнения seed скрипта доступны следующие тестовые пользователи:

```
Email: user1@example.com
Password: password123

Email: user2@example.com
Password: password123

Email: user3@example.com
Password: password123
```

## API Endpoints

### Аутентификация

- `POST /api/auth/register` - Регистрация пользователя
- `POST /api/auth/login` - Вход пользователя
- `GET /api/auth/profile` - Получение профиля (требует авторизации)

### Мероприятия

- `GET /api/events` - Получение всех мероприятий (требует авторизации)
- `GET /api/events/:id` - Получение мероприятия по ID (требует авторизации)
- `GET /api/events/my-events` - Получение мероприятий пользователя (требует авторизации)

### Бронирования

- `POST /api/bookings/reserve` - Создание бронирования (требует авторизации)
- `DELETE /api/bookings/:eventId` - Отмена бронирования (требует авторизации)
- `GET /api/bookings` - Получение бронирований пользователя (требует авторизации)

## Структура базы данных

### Таблица users

- `id` (VARCHAR, PRIMARY KEY) - Уникальный идентификатор пользователя
- `email` (VARCHAR, UNIQUE) - Email пользователя
- `password` (VARCHAR) - Хешированный пароль
- `name` (VARCHAR) - Имя пользователя
- `created_at` (TIMESTAMP) - Дата создания

### Таблица events

- `id` (SERIAL, PRIMARY KEY) - Уникальный идентификатор мероприятия
- `name` (VARCHAR) - Название мероприятия
- `total_seats` (INT) - Общее количество мест
- `start_date` (TIMESTAMP) - Дата начала
- `end_date` (TIMESTAMP) - Дата окончания
- `description` (TEXT) - Описание
- `location` (VARCHAR) - Местоположение
- `created_at` (TIMESTAMP) - Дата создания

### Таблица bookings

- `id` (SERIAL, PRIMARY KEY) - Уникальный идентификатор бронирования
- `event_id` (INT, FOREIGN KEY) - Ссылка на мероприятие
- `user_id` (VARCHAR, FOREIGN KEY) - Ссылка на пользователя
- `created_at` (TIMESTAMP) - Дата создания
- UNIQUE constraint на (event_id, user_id) - предотвращает двойное бронирование

## Применяемые принципы

### SOLID

- **Single Responsibility**: Каждый класс/модуль отвечает за одну задачу (сервисы, контроллеры, middleware)
- **Open/Closed**: Код открыт для расширения через middleware и сервисы
- **Liskov Substitution**: Типы TypeScript обеспечивают правильное использование интерфейсов
- **Interface Segregation**: Разделение типов и интерфейсов по их назначению
- **Dependency Inversion**: Использование зависимостей через импорты и инъекции

### DRY (Don't Repeat Yourself)

- Переиспользуемые компоненты (EventCard)
- Общий API client с interceptors
- Централизованная обработка ошибок
- Общие типы для frontend и backend

### KISS (Keep It Simple, Stupid)

- Простая и понятная структура проекта
- Минимальное количество зависимостей
- Понятные названия переменных и функций
- Прямолинейная бизнес-логика

### Best Practices

- TypeScript для типобезопасности
- Валидация данных на backend
- Централизованная обработка ошибок
- JWT для аутентификации
- Хеширование паролей
- Индексы в БД для производительности
- Транзакции для критических операций
- Responsive дизайн
- Loading states и error handling на frontend

## Production Build

Для сборки production версии:

```bash
npm run build
```

Запуск production версии:

```bash
cd backend
npm start
```

Для frontend нужно будет настроить веб-сервер (nginx, apache) для раздачи статических файлов из `frontend/dist`.

## Лицензия

MIT
