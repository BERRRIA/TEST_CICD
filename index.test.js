const fs = require('fs');

test('Проверка наличия ключевого заголовка в HTML', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  expect(html).toContain('<h1>Project CI/CD!</h1>');
});
