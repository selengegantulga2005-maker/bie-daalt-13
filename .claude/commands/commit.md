# /commit — Conventional Commit Message

Дараах өөрчлөлтөд Conventional Commits форматаар commit message бичиж өг:

## Формат:
```
<type>(<scope>): <description>

[optional body]

[Co-Authored-By: Claude <noreply@anthropic.com>]
```

## Төрөл (type):
- feat: шинэ feature
- fix: алдаа засах
- docs: зөвхөн документ
- test: тест нэмэх/засах
- refactor: кодын бүтэц өөрчлөх (feature/fix биш)
- chore: тохируулга, dependency

## Дүрэм:
- description нь imperative mood-д ("add" биш "adds")
- 72 тэмдэгтээс богино
- AI ашигласан бол Co-Authored-By нэм

$ARGUMENTS
