# Personal Task Tracker — README (Draft)

> ⚠️ Энэ нь draft хувилбар. Б хэсгийн хэрэгжилтийн явцад бүрэн болно.

## Тайлбар

Personal Task Tracker нь даалгавруудаа удирдах энгийн боловч бүрэн функциональ аппликейшн.

## Технологи

- **Backend**: Node.js 20+, Express 4, SQLite3, better-sqlite3
- **Frontend**: React 18, Vite 5
- **Test**: Jest, Supertest
- **API Docs**: swagger-jsdoc, swagger-ui-express

## Суулгах

```bash
git clone https://github.com/<username>/bie-daalt-13.git
cd bie-daalt-13/partB
npm install
cp .env.example .env
npm run dev
```

## Ажиллуулах

```bash
# Development (backend + frontend хамт)
npm run dev

# Backend л
npm run server

# Frontend л
npm run client
```

Хөтөч дээр: `http://localhost:5000`
API: `http://localhost:5000/api`
API Docs: `http://localhost:5000/api-docs`

## Тест

```bash
npm test              # Бүх тест
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

## Feature-үүд

- ✅ Task CRUD (үүсгэх, харах, засах, устгах)
- ✅ Status удирдлага (todo → in-progress → done)
- ✅ Priority тохируулах (low / medium / high)
- ✅ Due date болон label
- ✅ Хайлт болон filter
- ✅ Dashboard (статистик)

## API Endpoints

| Method | URL | Тайлбар |
|--------|-----|---------|
| GET | `/api/tasks` | Бүх task (filter боломжтой) |
| POST | `/api/tasks` | Шинэ task |
| GET | `/api/tasks/:id` | Нэг task |
| PUT | `/api/tasks/:id` | Task засах |
| DELETE | `/api/tasks/:id` | Task устгах |
| GET | `/health` | Health check |

## Лиценз

Сургалтын зориулалттай. ШУТИС F.CSM311.
