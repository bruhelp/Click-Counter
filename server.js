const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Собственный middleware для логирования
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// Статические файлы
app.use(express.static(path.join(__dirname, 'public')));

// Подключаем маршруты только если файл существует
const routesPath = path.join(__dirname, 'routes', 'counterRoutes.js');
if (fs.existsSync(routesPath)) {
  const counterRoutes = require('./routes/counterRoutes');
  app.use('/api', counterRoutes);
} else {
  console.error('ВНИМАНИЕ: Файл routes/counterRoutes.js не найден!');
}

// Запуск сервера
app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
  console.log(`📁 Статические файлы: ${path.join(__dirname, 'public')}`);
});