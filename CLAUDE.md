# CLAUDE.md — Personal Task Tracker

AI assistant-д зориулсан төслийн гарын авлага. Энэ файлыг эхлэхийн өмнө заавал уншина уу.

## Төслийн тойм

Personal Task Tracker — Node.js/Express REST API + React frontend + SQLite database.

## Build команд

```bash
# Backend суулгах, ажиллуулах
cd partB && npm install
npm run dev          # nodemon-оор development mode
npm start            # production mode
npm test             # Jest тест ажиллуулах
npm run test:watch   # watch mode

# Frontend (хэрэв тусдаа байвал)
cd partB/client && npm install && npm start
```

## Архитектурын дүрмүүд

- **REST API зарчим дагаарай**: GET/POST/PUT/DELETE зөв ашиглах
- **Error handling**: Бүх route-д try/catch байна, 4xx/5xx зөв буцаана
- **Validation**: Input бүрийг backend-д шалгана (frontend validation нь нэмэлт)
- **Database**: SQLite файл `partB/data/tasks.db` байрлана
- **Env variables**: `.env` файл ашиглана, repo-д commit хийхгүй

## Файлын бүтэц (Convention)

```
partB/
  src/
    routes/      # Express route handler-ууд
    models/      # Database query функцүүд
    middleware/  # Auth, validation, error handler
    app.js       # Express app setup
    server.js    # Entry point
  tests/         # Jest тест файлууд
  client/        # React frontend
```

## Кодны дүрмүүд

- **JavaScript**: ES6+ (async/await, destructuring, arrow functions)
- **Нэрлэлт**: camelCase хувьсагч, PascalCase React component, kebab-case файл
- **Commit**: Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`)
- **Comment**: Монгол эсвэл англи — холихгүй (нэг файлд нэг хэл)

## No-Go Zones (хийхгүй зүйлүүд)

- `eval()` болон `Function()` ашиглахгүй
- SQL query-д string concatenation ашиглахгүй → parameterized query заавар
- `console.log` production код-д үлдээхгүй → logger ашиглана
- `*` wildcard CORS-д ашиглахгүй (development-д л зөвшөөрнө)
- Password эсвэл API key-г hardcode хийхгүй
- `node_modules/` болон `.env`-г commit хийхгүй

## Database Schema

```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'todo',      -- todo | in-progress | done
  priority TEXT DEFAULT 'medium',  -- low | medium | high
  due_date TEXT,                   -- ISO 8601 format
  label TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoint-үүд

```
GET    /api/tasks          — бүх даалгавар (filter, search боломжтой)
POST   /api/tasks          — шинэ даалгавар
GET    /api/tasks/:id      — нэг даалгавар
PUT    /api/tasks/:id      — шинэчлэх
DELETE /api/tasks/:id      — устгах
GET    /api/tasks/search   — хайх
GET    /health             — health check
```

## Тест бичих дүрэм

- Нэг функц → нэг `describe` блок
- Happy path + edge case + error case бүгдийг тест хийнэ
- Mock database-г ашиглана (бодит DB-д тест бичихгүй)
- Тест нэр нь: `should <expected behavior> when <condition>`

## AI ашиглалтын дүрэм

- AI үүсгэсэн кодыг шууд paste хийхгүй — эхлээд review хийнэ
- Security-тэй холбоотой код (auth, SQL, input validation) заавар гараар шалгана
- Hallucination шалгах: package нэр, API signature, deprecated функц
- Бүх AI session-ыг `partB/ai-sessions/` дотор хадгална
