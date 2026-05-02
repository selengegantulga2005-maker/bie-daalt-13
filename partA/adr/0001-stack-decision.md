# ADR-001: Stack Сонголт — Node.js + Express + SQLite + React

**Статус:** Accepted  
**Шийдвэр гаргагч:** Г. Сэлэнгэ (B242270106)  
**AI хамтрагч:** Claude (Anthropic)

---

## Нөхцөл байдал (Context)

Personal Task Tracker бие даалтын хувьд дараах шаардлагуудыг хангах stack сонгох хэрэгтэй байв:

1. Хурдан эхлэх боломжтой (суулгалт хялбар)
2. Task-ын relational өгөгдлийг зөв зохицуулах
3. REST API + Frontend бүрэн хэрэгжүүлэх
4. Unit test бичиход тохиромжтой
5. AI workflow-д (Claude Code/Cursor) сайн дэмжлэгтэй

AI-тай хамтран 3 stack-ийг харьцуулж (STACK-COMPARISON.md) нэгийг сонгосон.

---

## Шийдвэр (Decision)

**Сонгосон stack: Node.js v20 + Express v4 + SQLite3 + React v18 + Vite**

### Бүрэлдэхүүн хэсэг бүрийн шийдвэр

| Давхарга | Технологи | Шалтгаан |
|----------|-----------|---------|
| Runtime | Node.js 20 LTS | Тогтвортой, урт хугацааны дэмжлэгтэй |
| Framework | Express 4 | Хамгийн түгээмэл, жишээ олон, AI туслалцаа сайн |
| Database | SQLite3 (better-sqlite3) | Zero-config, task-ын structured data-д тохиромжтой |
| ORM/Query | Raw SQL + parameterized query | SQL дадлага хийх, нэмэлт abstraction layer хэрэггүй |
| Frontend | React 18 + Vite | Vite хурдан HMR, React өргөн дэмжлэгтэй |
| Test | Jest + Supertest | Express integration test-д стандарт |
| API Docs | swagger-jsdoc | JSDoc comment-оос OpenAPI 3.0 үүсгэнэ |

---

## Хувилбаруудын үнэлгээ (Alternatives Considered)

### Хувилбар 1: Python + FastAPI + PostgreSQL + React
- **Татгалзсан шалтгаан**: PostgreSQL суулгалт шаардлагатай; 2 хэл (Python/JS) — cognitive overhead; жижиг проектэд хэт хүчтэй.

### Хувилбар 2: Node.js + Express + MongoDB + React
- **Татгалзсан шалтгаан**: Task-ын өгөгдөл нь тодорхой бүтэцтэй → NoSQL-ийн давуу тал ашиглагдахгүй; MongoDB Atlas account эсвэл Docker шаардлагатай.

---

## Үр дагавар (Consequences)

### Эерэг
- `npm install` → `npm run dev` — нэмэлт тохируулга хэрэггүй
- JS нэг хэлээр бичнэ → frontend-backend context switch байхгүй
- SQLite нь `.db` файл → version control-д оруулах боломжтой (test data)
- better-sqlite3 нь synchronous API → async/callback complexity байхгүй

### Сөрөг / Эрсдэл
- SQLite нь concurrent write хязгаарлагдмал → production-д upgrade хэрэгтэй болж болно
- Автомат OpenAPI үүсгэхгүй → swagger-jsdoc comment бичих нэмэлт ажил

### Багасгах арга
- Concurrent write асуудал: Энэ проектэд single-user тул хамаагүй
- OpenAPI: swagger-jsdoc library нэмэн, `/api-docs` endpoint үүсгэнэ

---

## AI-тай ярилцсан товч

> Би FastAPI-ийн автомат OpenAPI үүсгэдэг онцлогийг сонирхсон.
> AI: "FastAPI-ийн давуу тал бодитой, гэхдээ та Python болон Node.js-ийн аль алиныг
> бие даалтад хэрэглэж байгаа бол нэг хэл баримтлах нь илүү үр дүнтэй.
> swagger-jsdoc нь нэмэлт ажил шаардсан ч Express-тэй хослуулахад хялбар."
> → Stack A-г сонгосон шийдвэрийг баталгаажуулсан.
