# Personal Task Tracker — Backend API

## Тойм

Node.js + Express + SQLite REST API. Task CRUD, filter, search, dashboard статистик.

## Суулгах

```bash
cd partB
npm install
cp .env.example .env
```

## Ажиллуулах

```bash
npm run dev     # Development (nodemon)
npm start       # Production
```

- API: `http://localhost:5000/api`
- Docs: `http://localhost:5000/api-docs`
- Health: `http://localhost:5000/health`

## Тест

```bash
npm test              # Бүх тест (20+ тест)
npm run test:watch    # Watch mode
npm run test:coverage # Coverage
```

## API Endpoints

| Method | Endpoint | Тайлбар |
|--------|----------|---------|
| GET | `/api/tasks` | Жагсаалт (filter боломжтой) |
| GET | `/api/tasks?status=todo` | Status-аар filter |
| GET | `/api/tasks?priority=high` | Priority-аар filter |
| GET | `/api/tasks?search=keyword` | Хайлт |
| GET | `/api/tasks/stats` | Dashboard статистик |
| GET | `/api/tasks/:id` | Нэг task |
| POST | `/api/tasks` | Шинэ task |
| PUT | `/api/tasks/:id` | Task засах |
| DELETE | `/api/tasks/:id` | Task устгах |

## Task JSON Формат

```json
{
  "id": 1,
  "title": "Даалгавар нэр",
  "description": "Дэлгэрэнгүй",
  "status": "todo",
  "priority": "medium",
  "due_date": "2025-12-31",
  "label": "ажил",
  "created_at": "2025-01-15T10:00:00",
  "updated_at": "2025-01-15T10:00:00"
}
```

## Бүтэц

```
partB/
  src/
    app.js              # Express тохируулга
    server.js           # Entry point
    database.js         # SQLite connection + schema
    routes/tasks.js     # API routes + Swagger docs
    models/taskModel.js # SQL query функцүүд
    middleware/
      validate.js       # Input validation
      errorHandler.js   # Централизованный error handling
  tests/
    tasks.test.js       # Integration тест (20+)
    validate.test.js    # Unit тест
  data/                 # SQLite DB файл (gitignore)
  ai-sessions/          # AI chat log
```

## Хэрэглэсэн технологи

| Package | Зориулалт |
|---------|----------|
| express | Web framework |
| better-sqlite3 | SQLite driver |
| cors | CORS middleware |
| dotenv | Env variable |
| swagger-jsdoc | OpenAPI spec үүсгэх |
| swagger-ui-express | API docs UI |
| jest | Тест framework |
| supertest | HTTP integration тест |
| nodemon | Dev auto-restart |
