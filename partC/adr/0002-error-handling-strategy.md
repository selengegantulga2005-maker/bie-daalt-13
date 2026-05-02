# ADR-002: Централизованный Error Handling Strategy

**Статус:** Accepted  
**Шийдвэр гаргагч:** Г. Сэлэнгэ (B242270106)  
**AI хамтрагч:** Claude (Anthropic)

---

## Нөхцөл байдал (Context)

Build хийх явцад route handler бүрт try/catch давтагдах асуудал тулгарсан. Route 5 болоход дараах хэлбэрийн давтагдал тодорхой болсон:

```js
router.get('/:id', (req, res) => {
  try {
    const task = model.getTaskById(id);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message }); // Давтагдаж байна!
  }
});
```

Асуудал:
1. Алдааны хариу format бүр дэх route-д өөр өөр болох эрсдэл
2. DRY зарчим зөрчигдөж байна
3. SQLite-ийн тусгай алдаануудыг (CONSTRAINT, BUSY) ялгаж зохицуулах хэрэгтэй

---

## AI-тай ярилцсан

**Би:** Express-д error handling-г яаж нэгтгэх вэ?

**AI Хувилбар 1 санал болгов:**
```js
// Route бүрт wrapper ашиглах
const asyncHandler = fn => (req, res, next) => 
  Promise.resolve(fn(req, res, next)).catch(next);
```

**AI Хувилбар 2 санал болгов:**
```js
// Express-ийн built-in 4-параметрийн error middleware
app.use((err, req, res, next) => { ... });
```

**AI-тай хамтран тайлбарласан зүйл:**
> "Хувилбар 1 нь async route-д тохиромжтой — Promise reject автоматаар next(err) руу дамжина. Хувилбар 2 нь ямар ч error-г барьдаг centralised handler. Хоёулаа нэгтгэх боломжтой."

---

## Шийдвэр (Decision)

**Хоёр хувилбарыг хослуулсан:**

1. `errorHandler.js` middleware-г `app.js`-ийн сүүлд байрлуулах
2. Route handler-т `next(err)` pattern ашиглах (try/catch дотор)
3. SQLite-ийн тусгай алдааг (`SQLITE_CONSTRAINT`) errorHandler-т ялгах

```js
// errorHandler.js
function errorHandler(err, req, res, next) {
  if (err.code === 'SQLITE_CONSTRAINT') {
    return res.status(400).json({ error: 'Өгөгдлийн хязгаарлалт зөрчигдсөн' });
  }
  res.status(err.status || 500).json({ error: err.message || 'Серверийн алдаа' });
}
```

**asyncHandler-г сонгоогүй шалтгаан:** better-sqlite3 нь synchronous API — async/await хэрэглэхгүй тул asyncHandler нэмэлт complexity болно.

---

## Үр дагавар (Consequences)

### Эерэг
- Алдааны хариу format нэгдмэл — бүх endpoint ижил JSON structure буцаана
- SQLite-ийн тусгай алдаа нэг газарт зохицуулагдана
- Route handler нь business logic-г л агуулна, error format мэдэх шаардлагагүй

### Сөрөг
- errorHandler нь `app.use()`-д сүүлд байх ёстой гэдгийг мэдэхгүй хүн нэмэлт middleware нэмэхэд алдаа гарч болно → CLAUDE.md-д баримтлав

### Хэрэгжилт
- `partB/src/middleware/errorHandler.js` үүсгэсэн
- `partB/src/app.js`-д бусад middleware-с хойш (`app.use(errorHandler)`) байрлуулсан
