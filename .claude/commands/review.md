# /review — Security & Robustness Review

Дараах кодыг security болон robustness-ийн үүднээс шалга:

## Шалгах зүйлс:

### OWASP Top 10
- [ ] SQL Injection: parameterized query ашиглаж байна уу?
- [ ] Input validation: бүх user input шалгагдаж байна уу?
- [ ] Error handling: stack trace хэрэглэгчид харагдаж байна уу?
- [ ] Sensitive data: password/key log-д орж байна уу?

### Robustness
- [ ] Edge case: хоосон input, null, undefined шалгасан уу?
- [ ] Async error: try/catch эсвэл .catch() бүрэн үү?
- [ ] Type check: гадаад өгөгдлийн төрлийг шалгаж байна уу?

### Зааварчилгаа
Олдсон асуудал бүрийг [SEVERITY: HIGH/MEDIUM/LOW] гэж тэмдэглэн, засварын кодтой санал болго.

$ARGUMENTS
