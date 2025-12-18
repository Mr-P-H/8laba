const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
const port = 3001;

// Настройка CORS
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
});

// Логирование запросов
server.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Задержка для имитации реального сервера (опционально)
server.use((req, res, next) => {
  setTimeout(next, 100);
});

server.use(middlewares);
server.use(router);

server.listen(port, () => {
  console.log(`✅ JSON Server запущен на http://localhost:${port}`);
  console.log(`📊 Доступные endpoints:`);
  console.log(`   GET    http://localhost:${port}/users`);
  console.log(`   POST   http://localhost:${port}/users`);
  console.log(`   PUT    http://localhost:${port}/users/:id`);
  console.log(`   DELETE http://localhost:${port}/users/:id`);
  console.log(`\n   GET    http://localhost:${port}/feedbacks`);
  console.log(`   POST   http://localhost:${port}/feedbacks`);
  console.log(`   DELETE http://localhost:${port}/feedbacks/:id`);
  console.log(`\n   GET    http://localhost:${port}/products`);
  console.log(`   GET    http://localhost:${port}/posts`);
});