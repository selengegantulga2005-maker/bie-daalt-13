# AI Session 03 — Test & OpenAPI Spec

**Хэрэгсэл:** Claude Code  
**Зорилго:** Jest тест + swagger-jsdoc OpenAPI spec нэмэх

---

## Хийсэн ажил

**Би:** tasks.test.js-д ≥15 тест бич. Edge case, error case багтаа.

**AI:** Supertest ашиглан бүрэн тест файл үүсгэсэн.

**Миний review:**
- `afterAll` дахь DB цэвэрлэлт зөв ✓
- Тест тус бүр нэг зүйл л шалгадаг ✓
- Edge case (trim whitespace, 255+ chars) нэмсэн ✓

## Swagger / OpenAPI нэмэх

**AI:** swagger-jsdoc + JSDoc comment-аар OpenAPI 3.0 spec үүсгэх арга харуулсан.

Нэг анхааруулга: AI `@swagger` tag-ийн syntax-г буруу бичсэн (`responses` дотор `schema` байвал зохих газарт `content` байхгүй байсан). Official swagger-jsdoc жишээтэй харьцуулж засав.

## Дүгнэлт

AI тест бичихэд маш хурдан туслав — 15+ тест ~10 минутад. Гэхдээ:
- Edge case зарим нь дутуу байсан → гараар нэмсэн
- DB cleanup дахь `fs.unlinkSync` — AI санал болгосон, тохиромжтой шийдэл
