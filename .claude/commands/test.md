# /test — Test Generation

Дараах кодод Testing Pyramid-аар тест бичиж өг:

## Тест бүтэц:
1. **Unit test** — функц бүрт тусдаа
2. **Happy path** — зөв input → зөв output
3. **Edge case** — хязгарын утга (0, хоосон, маш урт, тусгай тэмдэгт)
4. **Error case** — буруу input → зөв алдааны мессеж

## Формат:
```js
describe('<функцийн нэр>', () => {
  it('should <expected> when <condition>', () => { ... });
});
```

Jest + Supertest ашиглана. Mock хэрэгтэй бол jest.fn() ашигла.
Монгол тайлбар нэмж болно.

$ARGUMENTS
