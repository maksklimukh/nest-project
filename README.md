# Календар подій

Планувальник задач з календарем, аналогічний до Google Calendar.

## Структура проєкту

- `backend/` - NestJS бекенд
- `frontend/` - React фронтенд

## Функціонал

- ✅ Реєстрація користувачів
- ✅ Авторизація (JWT)
- ✅ Створення подій
- ✅ Перегляд подій в календарі
- ✅ Редагування подій
- ✅ Видалення подій
- ✅ Календар з різними видами (місяць, тиждень, день, розклад)

## Запуск проєкту

### Бекенд

```bash
cd backend
npm install
npm run start:dev
```

Бекенд буде доступний на http://localhost:3001

### Фронтенд

```bash
cd frontend
npm install
npm start
```

Фронтенд буде доступний на http://localhost:3000

## Технології

**Backend:**
- NestJS
- TypeORM
- SQLite
- JWT Authentication
- Passport

**Frontend:**
- React
- React Router
- React Big Calendar
- Axios
- Moment.js

## API Endpoints

### Authentication
- `POST /auth/register` - Реєстрація
- `POST /auth/login` - Вхід
- `GET /auth/me` - Поточний користувач

### Events
- `GET /events` - Отримати всі події
- `POST /events` - Створити подію
- `GET /events/:id` - Отримати подію
- `PATCH /events/:id` - Оновити подію
- `DELETE /events/:id` - Видалити подію

