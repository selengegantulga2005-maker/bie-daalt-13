# AI Session 01 — Backend Setup & Task CRUD

**Хэрэгсэл:** Claude Code  
**Зорилго:** Express backend суурь + task CRUD endpoint

---

## Хийсэн ажил

**Би:** Express + SQLite-аар task CRUD API хийж өг. better-sqlite3 ашиглана.

**AI:** database.js, taskModel.js, routes/tasks.js-г үүсгэж өгсөн.

**Миний review:**
- `updated_at` trigger-г AI анх мартсан → нэмүүлсэн
- Error handling бүрэн байсан ✓
- Parameterized query ашигласан ✓ (SQL injection аюулгүй)

## Hallucination тэмдэглэл

AI `better-sqlite3`-ийн `.run()` методын буцааж өгдөг утгыг буруу тайлбарласан:
- AI хэлсэн: `result.rowsAffected`
- Бодит байдал: `result.changes`
- Засгасан арга: npm docs-г шалгаж засав

## Авсан кодын хэсэг

`taskModel.js`-ийн бүтэц — AI үүсгэсэн, би `getStats()` функц нэмсэн.
