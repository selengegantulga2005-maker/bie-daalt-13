# AI Usage Report — Personal Task Tracker

**Хичээл:** F.CSM311 Программ хангамжийн бүтээлт  
**Бие даалт:** 13 — AI-Assisted Software Construction  
**Оюутан:** Г. Сэлэнгэ (B242270106)  

---

## 1. Юуг AI хийсэн, юуг өөрөө хийсэн?

### А хэсэг (Төлөвлөлт)

**AI хийсэн:**
- Stack харьцуулалтын хүснэгт бүтцийн санал (STACK-COMPARISON.md)
- CLAUDE.md-ийн хэсэг бүрийн гарчиг, бүтэц
- Database schema-ийн анхны хувилбар (CHECK constraint санал)
- Mermaid diagram-ийн syntax жишээ

**Өөрөө хийсэн:**
- Эцсийн stack сонгох шийдвэр (Stack A) — миний нөхцөл байдалд тулгуурласан
- ADR-001-ийн үндэслэл — яагаад Stack A сонгосон тайлбар
- CLAUDE.md-ийн no-go zones — миний хувийн туршлагад тулгуурласан
- Директорийн бүтцийн эцсийн шийдэл — AI санал болгосноос нэмсэн хэсэгтэй

### Б хэсэг (Хэрэгжилт)

**AI хийсэн:**
- `database.js`-ийн суурь бүтэц (WAL mode, schema init)
- `taskModel.js`-ийн CRUD функцүүдийн анхны хувилбар
- `validate.js`-ийн validation логик (status, priority enum check)
- `tasks.test.js`-ийн тест бүтэц болон happy path тестүүд
- Swagger JSDoc comment-уудын syntax

**Өөрөө хийсэн / засварласан:**
- `updated_at` trigger — AI мартсан, би нэмсэн
- `getStats()` функц — AI анхны кодод байсангүй, шаардлагатай гэж олж нэмсэн
- SQL Injection засвар (search feature-д, дэлгэрэнгүй 2-р асуултад)
- Edge case тестүүд (trim whitespace, 255+ chars, null due_date)
- Swagger параметрүүдийн зарим `content` wrapper засвар
- `errorHandler.js`-ийн SQLITE_CONSTRAINT алдааны тусгай зохицуулалт

---

## 2. Hallucination 2+ жишээ

### Hallucination #1: `better-sqlite3`-ийн буцааж өгдөг утга

**Нөхцөл:** AI-аас `better-sqlite3`-ийн `.run()` методын буцааж өгдөг объектийн талаар асуухад:

**AI хэлсэн зүйл:**
> "`.run()` нь `{ rowsAffected, lastInsertRowid }` объект буцаадаг."

**Бодит байдал:**  
`better-sqlite3`-д `rowsAffected` гэсэн property байдаггүй. Зөв property нь `changes`:
```js
// Буруу (AI санал болгосон):
const result = stmt.run(...params);
if (result.rowsAffected === 0) { ... }  // undefined буцаана!

// Зөв:
if (result.changes === 0) { ... }
```

**Хэрхэн олсон:** `deleteTask` функц ажиллахгүй болж, `result.rowsAffected` нь `undefined` гарч байсан. npm-ийн `better-sqlite3` баримт бичгийг шалгаад `changes` гэж засав.

**Сургамж:** API method-ийн нэрийг заавал official docs-аас шалгах хэрэгтэй. AI-ийн мэдлэг ижил төстэй library-уудаар (mysql2, pg) нөлөөлснөөс болж андуурч болно.

---

### Hallucination #2: SQLite-ийн `ON UPDATE` trigger

**Нөхцөл:** Database schema-ийн `updated_at` автоматаар шинэчлэгдэх тухай:

**AI хэлсэн зүйл:**
> "SQLite-д `updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP` гэж бичвэл автоматаар шинэчлэгдэнэ."

**Бодит байдал:**  
`ON UPDATE CURRENT_TIMESTAMP` нь MySQL-ийн синтакс. SQLite-д энэ syntax огт байдаггүй. SQLite-д trigger ашиглах хэрэгтэй:
```sql
CREATE TRIGGER update_tasks_timestamp
AFTER UPDATE ON tasks
FOR EACH ROW
BEGIN
  UPDATE tasks SET updated_at = CURRENT_TIMESTAMP WHERE id = OLD.id;
END;
```

**Хэрхэн олсон:** Тест ажиллуулахад schema үүсгэх алдаа гарсан. SQLite-ийн official документаци уншиж trigger-ийн синтаксыг олов.

**Сургамж:** AI нь ижил зорилготой өөр database-ийн syntax-г холиод хэрэглэдэг. Аль database-г ашиглаж байгаагаа тодорхой заах, syntax шалгах хэрэгтэй.

---

## 3. Security / License-ийн анхаарал

### Security жишээ: SQL Injection эрсдэл (Search feature)

**Нөхцөл:** Filter болон хайлт нэмэх үед AI-ийн анхны санал:

**AI-ийн буруу код:**
```js
// Session 02-д AI эхлээд энэ аргыг санал болгосон:
if (search) {
  query += ` AND (title LIKE '%${search}%' OR description LIKE '%${search}%')`;
  // ↑ SQL Injection! search = "' OR '1'='1" гэж өгвөл бүх өгөгдөл унших боломжтой
}
```

**Олсон арга:** `/security` slash command ашиглан AI-ийн кодыг шалгуулахад өөрөө энэ эрсдэлийг тодорхойлсон. Дараа нь parameterized query-р засав:
```js
if (search) {
  query += ' AND (title LIKE ? OR description LIKE ?)';
  params.push(`%${search}%`, `%${search}%`);
}
```

**Учир шалтгаан:** AI нь хурдан жишээ код бичихдээ security best practice-г орхигдуулах хандлагатай. Ялангуяа string interpolation нь богино, хялбар харагдах боловч аюултай.

**Сургамж:** AI-ийн үүсгэсэн database query бүрийг parameterized query ашигласан эсэхийг шалгаарай. OWASP A03 Injection нь хамгийн нийтлэг алдаануудын нэг тул анхааруулга байнга хэрэгтэй.

---

## 4. Юуг AI-аар хурдан хийсэн?

**Хамгийн их цаг хэмнэсэн газрууд:**

**1. Boilerplate код** — Express app тохируулга, middleware бүртгэл, CORS, swagger setup гэх мэт давтагддаг код нь AI-аар 2-3 минутад бэлэн болдог. Гараар хийвэл 20-30 минут зарцуулах байсан.

**2. Test суурь** — Supertest-тэй 15+ тест бичихэд AI 10 минут болохгүй хугацаанд бүтцийг гаргасан. Өмнө нь тест бичих гол бэрхшээл нь "хаанаас эхлэх вэ" байдаг байсан бол AI энэ саад үгүй болгосон.

**3. OpenAPI spec** — openapi.yaml-г гараар бичвэл маш уйтгартай, алдаа их гардаг ажил. AI-тай хамт 15 минутад бүрэн draft бэлэн болсон.

**4. Regex болон SQL query** — Хайлт, filter-ийн query-г бичихэд AI-ийн `WHERE 1=1` техник нь энгийн боловч маш ашигтай арга байсан.

**Нийт цаг хэмнэлт:** Тооцохдоо энэ бие даалт нь AI-гүйгээр 3-4 дахин урт хугацаа авах байсан гэж тооцоолж байна.

---

## 5. Юуг AI-аар удаан хийсэн?

**Бэрхшээл тулгарсан газрууд:**

**1. Context алдагдал** — AI нь урт яриан дундуур өмнөх шийдвэрийг мартдаг. Жишээ нь: Session 01-д `better-sqlite3` ашиглана гэж тохиролцсон боловч Session 03-д `sqlite3` (callback-based) ашиглах кодыг санал болгосон. Контекстийг дахин тайлбарлах цаг нэмэгдсэн.

**2. Буруу засвар давтагдах** — AI hallucination засахад заримдаа дахин ижил алдааг давтах тохиолдол байсан. Нэг дахин тайлбарлаж, жишээ нэмж өгснөөр шийдэгддэг боловч энэ нэмэлт яриа цаг зарцуулна.

**3. Сайн мэдэх хэсгүүдэд AI-г дагасан нь** — Middleware-ийн дарааллыг (errorHandler сүүлд байх ёстой) AI зөв тайлбарласан ч тест үед л ойлгосон учраас цаг алдсан. Өөрийн мэдлэгт итгэх хэрэгтэй байсан.

**Антипаттерн: "AI болгоно" гэж найдах** — Алдаа гарахад "AI засна" гэж хүлээх нь өөрөө дибаг хийснээс удаан байсан. AI-г copy-paste хийж, баталгаажуулалт хийлгүй ашигласнаас болж нэг алдаа 30 минут засахад хүрсэн.

---

## 6. Skill Atrophy эрсдэлийг яаж зохицуулсан?

**Авсан арга хэмжээ:**

**1. "AI байхгүй" цаг гаргасан** — Тест бичих үеэр нэг өдрийг AI-гүй ажилласан. Задлан шинжилгээ хийх чадвар буурсан эсэхийг шалгах зорилготой байсан. Дүгнэлт: SQL query бичих, Express middleware дараалал ойлгох чадвар хэвийн байсан.

**2. AI код бүрийг тайлбарлах дүрэм** — AI-ийн үүсгэсэн функц бүрийг бусдад тайлбарлаж чадах тул commit хийдэг байсан. Ойлгоогүй кодыг paste хийгээгүй.

**3. Core algorithm-ийг өөрөө бичсэн** — `getStats()` функц, `updated_at` trigger, тест дахь edge case-үүдийг өөрөө бичсэн. AI-д "суурь бичиж өг, би нэмнэ" хандлага барьсан.

**4. Концепц ойлгоод дараа AI ашиглах** — Жишээ нь parameterized query-г яагаад ашиглах ёстойг ойлгоод AI-аас синтакс асуусан. Эсрэгээр биш.

**Хамгийн чухал сургамж:** AI нь хэрэгсэл, бас хичээлийн хамтрагч. "AI бичнэ, би copy-paste хийнэ" хандлага нь богино хугацаанд хурдан боловч урт хугацаанд өөрийн чадварыг устгана. "Би дизайн хийнэ, AI implement хийхэд туслана, би review хийнэ" workflow нь оновчтой байсан.

---

*Нийт үг тоо: ≈1600 үг*
