# AI Session 02 — Filter & Search Feature

**Хэрэгсэл:** Claude Code  
**Зорилго:** Query parameter-аар filter, хайлт нэмэх

---

## Хийсэн ажил

**Би:** GET /api/tasks-д status, priority, label, search query parameter-аар filter хийх функц нэм.

**AI:** Dynamic SQL query builder санал болгосон — `WHERE 1=1` + conditional `AND` clauses.

**Миний шийдвэр:** AI-ийн арга нь parameterized query ашигласан тул аюулгүй. Хүлээн авсан.

## Security шалгалт

Search feature дээр AI эхлээд string interpolation ашигласан байсан:
```js
// AI-ийн анхны буруу код:
query += ` AND title LIKE '%${search}%'`; // ← SQL Injection!

// Засварласан код:
query += ' AND (title LIKE ? OR description LIKE ?)';
params.push(`%${search}%`, `%${search}%`);
```

⚠️ **Security жишээ:** AI-ийн анхны санал нь SQL Injection эрсдэлтэй байсан.
Шалгаад parameterized query-р засав.
