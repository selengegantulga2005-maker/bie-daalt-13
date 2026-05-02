# AI Planning Session — Товчилсон

**Хэрэгсэл:** Claude (claude.ai)  
**Зорилго:** Архитектур, stack, директор бүтцийг тогтоох

---

## Session 1: Stack Сонголт

**Би:** Personal task tracker бие даалтанд ямар stack хамгийн тохиромжтой вэ? 3 сонголт харьцуулж өг. Шаардлага: хурдан суулгалт, REST API, frontend, SQLite эсвэл PostgreSQL, Jest тест.

**AI:** Дараах 3 stack-ийг харьцуулъя:

Stack A — Node.js + Express + SQLite + React: Хамгийн хурдан эхлэх боломжтой. SQLite нь zero-config. JS нэг хэл. Сул тал: concurrent write хязгаарлагдмал.

Stack B — Python + FastAPI + PostgreSQL + React: FastAPI нь автомат OpenAPI үүсгэдэг давуу тал. PostgreSQL production-ready. Сул тал: 2 хэл, PostgreSQL суулгалт.

Stack C — Node.js + Express + MongoDB + React: Flexible schema. Сул тал: task-ын structured data-д NoSQL давуу тал байхгүй.

**Сонголт:** Stack A — жижиг проект, хурдан суулгалт, нэг хэл.

---

## Session 2: Архитектур Дизайн

**Би:** Task tracker-ийн Express backend-ийн folder structure-г тогтоо. Routes, models, middleware давхаргатай байгаарай.

**AI:**
```
src/
  routes/tasks.js        — CRUD endpoints
  models/taskModel.js    — SQL query functions
  middleware/validate.js — Input validation
  middleware/errorHandler.js
  database.js            — SQLite connection
  app.js                 — Express setup
  server.js              — Entry point
```

Давхаргын зарчим: Route → Middleware → Controller → Model → DB.
Controller нь model-г дуудна, model нь SQL ажиллуулна.

**Миний шийдвэр:** AI санал болгосон бүтцийг хүлээн авсан. errorHandler-г middleware давхаргад оруулах нь зөв — DRY зарчим.

---

## Session 3: Database Schema

**Би:** Task tracker-т ямар database schema хэрэгтэй вэ? Status, priority, due_date, label багтаасан байгаарай.

**AI:**
```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'todo' CHECK(status IN ('todo','in-progress','done')),
  priority TEXT DEFAULT 'medium' CHECK(priority IN ('low','medium','high')),
  due_date TEXT,
  label TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

CHECK constraint нэмсэн нь сайн санал — application layer-аас гадна DB-д ч шалгана.

**Миний review:** `updated_at` автоматаар шинэчлэгддэггүй SQLite-д — trigger эсвэл application-д хийх хэрэгтэй. Энэ нь AI-ийн анхаарлын дутагдал.

 **Hallucination тэмдэглэл:** AI эхний санал дээр `updated_at`-г автоматаар шинэчлэгдэнэ гэж хэлсэн. Гэхдээ SQLite-д `ON UPDATE CURRENT_TIMESTAMP` байдаггүй. Гараар шалгаж засав.

---

## Session 4: CLAUDE.md Бүтэц

**Би:** CLAUDE.md-д юу орох ёстой вэ? Claude Code-д зориулсан project context.

**AI:** Дараах хэсгүүд орох нь тохиромжтой:
- Build/test commands
- Folder structure тайлбар
- Coding conventions (naming, style)
- No-go zones (security, anti-patterns)
- Database schema summary
- API endpoints жагсаалт

**Миний шийдвэр:** AI-ийн бүтцийг баримтлан, Монгол тайлбартай болгов. No-go zones-д `eval()`, string concatenation SQL, hardcoded secrets нэмсэн.

---

## Ерөнхий дүгнэлт

| Асуудал | AI шийдэл | Миний шийдвэр |
|---------|-----------|---------------|
| Stack сонголт | Stack A санал болгосон | Зөвшөөрсөн |
| Folder structure | Стандарт MVC | Хүлээн авсан |
| DB schema | CHECK constraint сайн | `updated_at` trigger асуудал засав |
| CLAUDE.md | Бүтэц санал болгосон | Монгол тайлбар нэмсэн |
