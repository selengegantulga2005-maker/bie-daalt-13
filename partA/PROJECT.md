# PROJECT.md — Personal Task Tracker

## Сонгосон сэдэв

**Personal Task Tracker** — хувийн даалгавар удирдах систем

## Зорилго

Хэрэглэгч өдөр тутмын даалгавруудаа нэг дор удирдах боломжтой энгийн боловч бүрэн функциональ веб аппликейшн бүтээх. Энэ нь Trello эсвэл Todoist-ийн хялбарчилсан хувилбар гэж ойлгож болно.

## Scope (хамрах хүрээ)

### Багтах зүйлс (In Scope)
- Task CRUD (үүсгэх, унших, засах, устгах)
- Status удирдлага: `todo` → `in-progress` → `done`
- Priority тохируулах: `low` / `medium` / `high`
- Due date тавих (огноо)
- Label / tag нэмэх
- Хайлт (title, description-оор)
- Filter (status, priority, label-аар)
- REST API + React frontend
- SQLite database (file-based, тохируулга хэрэггүй)

### Багтахгүй зүйлс (Out of Scope)
- Хэрэглэгч бүртгэл / нэвтрэх (authentication)
- Олон хэрэглэгч (multi-user)
- File attachment
- Email notification
- Mobile app

## Гол Feature-үүд (3-5)

| # | Feature | Тайлбар |
|---|---------|---------|
| 1 | **Task CRUD** | Даалгавар үүсгэх, харах, засах, устгах |
| 2 | **Status & Priority** | Status шилжүүлэх, priority тохируулах |
| 3 | **Due Date & Label** | Огноо болон шошго нэмэх |
| 4 | **Search & Filter** | Title/description хайх, status/priority filter |
| 5 | **Dashboard** | Нийт / дууссан / хоцорсон task-ын тоо харах |

## Техникийн хүрээ

- **Backend**: Node.js v20+, Express v4, SQLite3
- **Frontend**: React v18, Vite
- **Test**: Jest + Supertest
- **API**: RESTful, JSON
- **Орчин**: MacOS / Linux / Windows (cross-platform)

## Амжилтын шалгуур

- [x] Бүх 5 feature ажиллаж байна
- [x] ≥10 unit test pass болно
- [x] API нь OpenAPI 3.0 spec-тэй
- [x] CLAUDE.md, ADR-001, ADR-002 бүрэн
- [x] ≥15 commit, ≥5 өдөр
