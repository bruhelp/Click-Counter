const counterEl = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const resetBtn = document.getElementById('resetBtn');
const setBtn = document.getElementById('setBtn');
const setValueInput = document.getElementById('setValue');
const historyList = document.getElementById('historyList');

// Загрузка текущего значения
async function loadCounter() {
  try {
    const res = await fetch('/api/counter');
    const data = await res.json();
    counterEl.textContent = data.count;
  } catch (error) {
    console.error('Ошибка загрузки счётчика:', error);
  }
}

// Загрузка истории
async function loadHistory() {
  try {
    const res = await fetch('/api/history?limit=5');
    const data = await res.json();
    
    historyList.innerHTML = '';
    data.history.reverse().forEach((item) => {
      const div = document.createElement('div');
      div.className = 'history-item';
      div.textContent = `${item.action}: ${item.count} (${new Date(item.timestamp).toLocaleTimeString()})`;
      historyList.appendChild(div);
    });
  } catch (error) {
    console.error('Ошибка загрузки истории:', error);
  }
}

// Увеличить счётчик
incrementBtn.addEventListener('click', async () => {
  try {
    const res = await fetch('/api/counter/increment', { method: 'POST' });
    const data = await res.json();
    counterEl.textContent = data.count;
    loadHistory();
  } catch (error) {
    console.error('Ошибка увеличения счётчика:', error);
  }
});

// Сбросить счётчик
resetBtn.addEventListener('click', async () => {
  if (!confirm('Вы уверены, что хотите сбросить счётчик?')) return;
  
  try {
    const res = await fetch('/api/counter', { method: 'DELETE' });
    const data = await res.json();
    counterEl.textContent = data.count;
    loadHistory();
  } catch (error) {
    console.error('Ошибка сброса счётчика:', error);
  }
});

// Установить значение
setBtn.addEventListener('click', async () => {
  const value = parseInt(setValueInput.value);
  
  if (isNaN(value)) {
    alert('Введите корректное число');
    return;
  }
  
  try {
    const res = await fetch('/api/counter', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value })
    });
    const data = await res.json();
    counterEl.textContent = data.count;
    setValueInput.value = '';
    loadHistory();
  } catch (error) {
    console.error('Ошибка установки значения:', error);
  }
});

// Инициализация
loadCounter();
loadHistory();