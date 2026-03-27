// Seletores
const habitInput = document.getElementById('habitInput');
const habitList = document.getElementById('habitList');
const stats = document.getElementById('progressStats');

// Carregar Dados
let habits = JSON.parse(localStorage.getItem('focus_flow_data')) || [];

// Iniciar App
function init() {
    render();
    updateDate();
}

function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('pt-BR', options);
}

function addHabit() {
    const text = habitInput.value.trim();
    if (!text) return;

    habits.push({ id: Date.now(), text, completed: false });
    habitInput.value = '';
    save();
}

function toggleHabit(id) {
    habits = habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h);
    save();
}

function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    save();
}

function save() {
    localStorage.setItem('focus_flow_data', JSON.stringify(habits));
    render();
}

function render() {
    habitList.innerHTML = '';
    const completedCount = habits.filter(h => h.completed).length;
    stats.textContent = `${completedCount}/${habits.length}`;

    habits.forEach(h => {
        const li = document.createElement('li');
        li.className = h.completed ? 'completed' : '';
        li.innerHTML = `
            <span onclick="toggleHabit(${h.id})">${h.text}</span>
            <span class="delete-btn" onclick="deleteHabit(${h.id})">✕</span>
        `;
        habitList.appendChild(li);
    });
}

// Atalho Tecla Enter
habitInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addHabit();
});

init();