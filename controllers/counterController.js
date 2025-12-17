const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/counter.json');

// Чтение данных
const readData = () => {
  try {
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return { count: 0, history: [] };
  }
};

// Сохранение данных
const saveData = (data) => {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// GET - получить текущий счётчик
exports.getCounter = (req, res) => {
  const data = readData();
  res.json({ count: data.count });
};

// GET - получить историю с фильтром
exports.getHistory = (req, res) => {
  const data = readData();
  const { limit } = req.query;
  
  let history = data.history;
  if (limit) {
    history = history.slice(-parseInt(limit));
  }
  
  res.json({ history });
};

// POST - увеличить счётчик
exports.incrementCounter = (req, res) => {
  const data = readData();
  data.count += 1;
  data.history.push({
    action: 'increment',
    count: data.count,
    timestamp: new Date().toISOString()
  });
  
  saveData(data);
  res.json({ count: data.count, message: 'Счётчик увеличен' });
};

// PUT - установить конкретное значение
exports.setCounter = (req, res) => {
  const { value } = req.body;
  
  if (typeof value !== 'number') {
    return res.status(400).json({ error: 'Значение должно быть числом' });
  }
  
  const data = readData();
  data.count = value;
  data.history.push({
    action: 'set',
    count: data.count,
    timestamp: new Date().toISOString()
  });
  
  saveData(data);
  res.json({ count: data.count, message: 'Значение установлено' });
};

// DELETE - сбросить счётчик
exports.resetCounter = (req, res) => {
  const data = { count: 0, history: [] };
  saveData(data);
  res.json({ count: 0, message: 'Счётчик сброшен' });
};

// GET с параметром - получить информацию об определённом клике
exports.getClickInfo = (req, res) => {
  const { id } = req.params;
  const data = readData();
  
  if (id >= data.history.length || id < 0) {
    return res.status(404).json({ error: 'Клик не найден' });
  }
  
  res.json({ click: data.history[id] });
};