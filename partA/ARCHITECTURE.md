# ARCHITECTURE.md — Personal Task Tracker

## Системийн архитектур

### Давхаргын диаграм

```mermaid
graph TB
    subgraph Client["🌐 Frontend (React + Vite)"]
        UI[UI Components]
        State[Local State / useState]
        API_Client[API Client / fetch]
    end

    subgraph Server["⚙️ Backend (Node.js + Express)"]
        Router[Express Router]
        Middleware[Middleware\nvalidation / error handler]
        Controller[Route Handlers]
        Model[Model Layer\nSQL queries]
    end

    subgraph Storage["💾 Storage"]
        DB[(SQLite\ntasks.db)]
    end

    UI --> State
    State --> API_Client
    API_Client -->|HTTP REST| Router
    Router --> Middleware
    Middleware --> Controller
    Controller --> Model
    Model --> DB
```

### Өгөгдлийн урсгал (Data Flow)

```mermaid
sequenceDiagram
    participant U as Хэрэглэгч
    participant R as React UI
    participant E as Express API
    participant D as SQLite DB

    U->>R: "Шинэ task нэмэх" товч дарна
    R->>E: POST /api/tasks {title, priority, due_date}
    E->>E: Input validation
    E->>D: INSERT INTO tasks ...
    D-->>E: {id: 42, ...}
    E-->>R: 201 Created {task}
    R-->>U: Task жагсаалтад нэмэгдэнэ
```

### Task Status State Machine

```mermaid
stateDiagram-v2
    [*] --> todo : Task үүсгэх
    todo --> in-progress : Эхлэх
    in-progress --> done : Дуусгах
    done --> todo : Дахин нээх
    in-progress --> todo : Буцаах
    todo --> [*] : Устгах
    in-progress --> [*] : Устгах
    done --> [*] : Устгах
```

### Модулийн тайлбар

| Модуль | Байршил | Үүрэг |
|--------|---------|-------|
| `app.js` | `src/` | Express app тохируулга, middleware бүртгэл |
| `server.js` | `src/` | HTTP server эхлүүлэх, port тохируулах |
| `routes/tasks.js` | `src/routes/` | `/api/tasks` endpoint бүх route |
| `models/taskModel.js` | `src/models/` | SQL query функцүүд |
| `middleware/validate.js` | `src/middleware/` | Input validation |
| `middleware/errorHandler.js` | `src/middleware/` | Централизованный error handling |
| `database.js` | `src/` | SQLite connection, schema migration |
| `App.jsx` | `client/src/` | React root component |
| `TaskList.jsx` | `client/src/components/` | Task жагсаалт |
| `TaskForm.jsx` | `client/src/components/` | Task үүсгэх/засах form |
| `TaskCard.jsx` | `client/src/components/` | Нэг task-ын card |
| `FilterBar.jsx` | `client/src/components/` | Filter болон хайлт |
| `Dashboard.jsx` | `client/src/components/` | Статистик харагдац |

## Директорийн бүтэц

```
partB/
├── package.json
├── .env.example
├── src/
│   ├── app.js
│   ├── server.js
│   ├── database.js
│   ├── routes/
│   │   └── tasks.js
│   ├── models/
│   │   └── taskModel.js
│   └── middleware/
│       ├── validate.js
│       └── errorHandler.js
├── client/
│   ├── package.json
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── components/
│           ├── TaskList.jsx
│           ├── TaskForm.jsx
│           ├── TaskCard.jsx
│           ├── FilterBar.jsx
│           └── Dashboard.jsx
├── tests/
│   ├── tasks.test.js
│   ├── taskModel.test.js
│   └── validate.test.js
├── data/
│   └── .gitkeep
└── ai-sessions/
    ├── 01-setup-and-crud.md
    ├── 02-filter-search.md
    └── 03-frontend-dashboard.md
```
