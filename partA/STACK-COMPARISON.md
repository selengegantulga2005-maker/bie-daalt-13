# STACK-COMPARISON.md — Stack Харьцуулалт

## AI-тай хамтран хийсэн харьцуулалт

AI-тай хийсэн харилцан яриа (товчилсон):

> **Би:** Personal task tracker-д ямар stack тохиромжтой вэ? 3 сонголт харьцуул.
> **AI:** Доорх 3 сонголтыг харьцуулъя...

---

## 3 Stack Харьцуулалт

| Шалгуур | Stack A: Node + Express + SQLite + React | Stack B: Python + FastAPI + PostgreSQL + React | Stack C: Node + Express + MongoDB + React |
|---------|------------------------------------------|-----------------------------------------------|------------------------------------------|
| **Суулгах хялбар** | ⭐⭐⭐⭐⭐ SQLite файл л хэрэгтэй | ⭐⭐⭐ PostgreSQL сервер суулгах хэрэгтэй | ⭐⭐⭐ MongoDB Atlas эсвэл local |
| **Хурд (dev)** | ⭐⭐⭐⭐⭐ npm install → ажиллана | ⭐⭐⭐⭐ pip + uvicorn | ⭐⭐⭐⭐ npm install → ажиллана |
| **Сурах хялбар** | ⭐⭐⭐⭐⭐ JS нэг хэл frontend+backend | ⭐⭐⭐ Python + async өөр paradigm | ⭐⭐⭐⭐ JS нэг хэл, гэхдээ NoSQL |
| **Scalability** | ⭐⭐⭐ SQLite single-file, хязгаарлагдмал | ⭐⭐⭐⭐⭐ PostgreSQL production-ready | ⭐⭐⭐⭐ MongoDB horizontal scale |
| **Task tracker-д тохирох** | ⭐⭐⭐⭐⭐ Structured data, relation хэрэгтэй | ⭐⭐⭐⭐ Тохиромжтой, илүү хүчтэй | ⭐⭐⭐ NoSQL task-д хэт уян |
| **OpenAPI support** | ⭐⭐⭐⭐ swagger-jsdoc | ⭐⭐⭐⭐⭐ FastAPI автоматаар үүсгэнэ | ⭐⭐⭐⭐ swagger-jsdoc |
| **Test хялбар** | ⭐⭐⭐⭐⭐ Jest + Supertest | ⭐⭐⭐⭐ pytest + httpx | ⭐⭐⭐⭐ Jest + Supertest |
| **Жижиг проектэд** | ✅ Хамгийн тохиромжтой | ⚠️ Хэт хүчтэй | ⚠️ Schema-less давуу тал ашиглагдахгүй |

---

## Дэлгэрэнгүй шинжилгээ

### Stack A: Node.js + Express + SQLite + React
**Давуу тал:**
- JavaScript нэг хэлээр frontend + backend бичнэ → context switch байхгүй
- SQLite нь zero-configuration: `.db` файл л хангалттай, тусдаа сервер хэрэггүй
- Task tracker нь relational data (task ↔ label, status) → SQL хамгийн тохиромжтой
- Jest + Supertest нь хамгийн тохиромжтой test stack
- npm ecosystem-д жишээ, tutorial хамгийн олон

**Сул тал:**
- SQLite нь concurrent write-д хязгаарлагдмал (энэ проектэд хамаагүй)
- FastAPI шиг автомат OpenAPI үүсгэхгүй (swagger-jsdoc нэмэх хэрэгтэй)

---

### Stack B: Python + FastAPI + PostgreSQL + React
**Давуу тал:**
- FastAPI нь OpenAPI spec автоматаар үүсгэдэг — хамгийн сайн feature
- PostgreSQL нь хамгийн найдвартай RDBMS
- Python type hints → код илүү тодорхой

**Сул тал:**
- 2 хэл (Python backend, JS frontend) → илүү complex
- PostgreSQL суулгах, тохируулах шаардлагатай
- Хичээлийн бусад ажлуудад JavaScript ашигласан → consistency алдагдана
- Жижиг проектэд PostgreSQL-ийн хүч шаардлагагүй

---

### Stack C: Node.js + Express + MongoDB + React
**Давуу тал:**
- JavaScript нэг хэл
- Flexible schema → хурдан prototype

**Сул тал:**
- Task tracker нь тодорхой бүтэцтэй өгөгдөл → NoSQL давуу тал ашиглагдахгүй
- MongoDB Atlas account эсвэл Docker хэрэгтэй
- SQL дадлага байхгүй болно

---

## Сонгосон Stack: **Stack A — Node.js + Express + SQLite + React**

### Шийдвэрийн үндэслэл

1. **Хялбар суулгалт** — `npm install` л хангалттай, нэмэлт сервер хэрэггүй
2. **Нэг хэл** — Frontend болон backend аль алинд JavaScript → cognitive load бага
3. **Өгөгдлийн бүтэц** — Task-ын өгөгдөл нь relational → SQLite хамгийн тохиромжтой
4. **Бие даалтын хүрээнд** — Production scalability биш, learning workflow голлоно
5. **AI workflow** — JS/Express дээр AI-ийн жишээ хамгийн их → hallucination бага

> AI-тай ярилцахад Stack B-ийн FastAPI автомат OpenAPI үүсгэдэг давуу талыг онцолсон.
> Гэхдээ проектийн хэмжээ, суулгалтын хялбар байдлыг тэнцвэрлэж Stack A-г сонгосон.
> ADR-001-д дэлгэрэнгүй үндэслэл бичигдсэн.
