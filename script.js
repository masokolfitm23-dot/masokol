
// Посилання на елементи DOM
const todoList = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

let todos = []; // Масив для зберігання всіх справ
const STORAGE_KEY = 'todoAppTodos';


const todoTemplate = (todo) => `
    <li class="list-group-item todo-item" data-id="${todo.id}">
        
        <input 
            type="checkbox" 
            class="form-check-input me-2" 
            id="todo-${todo.id}" 
            ${todo.isDone ? 'checked' : ''}
            onchange="checkTodo(${todo.id})"
        />

        <label for="todo-${todo.id}">
            <span class="${todo.isDone ? 'text-success text-decoration-line-through' : ''}">
                ${todo.text}
            </span>
        </label>
        
        <button onclick="deleteTodo(${todo.id})" class="btn btn-danger btn-sm float-end">
            delete
        </button>
    </li>
`;

// ===============================================
// 3. Функція render (Відображення всього списку)
// ===============================================

function render() {
    if (todoList) {
        // Перетворюємо масив об'єктів на HTML-рядки
        const htmlStrings = todos.map(todo => todoTemplate(todo));
        
        // Повністю замінюємо вміст списку
        todoList.innerHTML = htmlStrings.join('');
    }
}

// ===============================================
// 4. Функція updateCounter (Оновлення лічильників)
// ===============================================

function updateCounter() {
    const total = todos.length;
    
    // Кількість незроблених справ (використовуємо filter)
    const uncompleted = todos.filter(todo => !todo.isDone).length;
    
    if (itemCountSpan) {
        itemCountSpan.textContent = total;
    }
    if (uncheckedCountSpan) {
        uncheckedCountSpan.textContent = uncompleted;
    }
}

// ===============================================
// 5. Функція newTodo (Додавання нової справи)
// ===============================================

function newTodo() {
    // Запит для введення тексту завдання
    const todoText = prompt("Введіть нове завдання:");

    if (todoText && todoText.trim() !== "") {
        const newEntry = {
            id: Date.now(), // Унікальний ID
            text: todoText.trim(),
            isDone: false
        };
        
        todos.push(newEntry);
        
        // Оновлюємо
        render();
        updateCounter();
        saveTodos(); 
    }
}

// ===============================================
// 6. Функції deleteTodo та checkTodo
// ===============================================

// Видаляє відповідний елемент з масиву
function deleteTodo(id) {
    // Створюємо новий масив, виключаючи елемент з даним id
    todos = todos.filter(todo => todo.id !== id);
    
    render();
    updateCounter();
    saveTodos(); 
}

// Відмічає/знімає відмітку з елемента
function checkTodo(id) {
    // Знаходимо елемент, який потрібно змінити
    const todo = todos.find(todo => todo.id === id);
    
    if (todo) {
        todo.isDone = !todo.isDone; 
    }
    
    render();
    updateCounter();
    saveTodos(); 
}

// ===============================================
// 7. Local Storage (Завдання 3)
// ===============================================

function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function loadTodos() {
    const storedTodos = localStorage.getItem(STORAGE_KEY);
    if (storedTodos) {
        try {
            todos = JSON.parse(storedTodos);
        } catch (e) {
            console.error("Помилка при завантаженні Local Storage:", e);
            todos = [];
        }
    }
}

// ===============================================
// 8. Ініціалізація застосунку при завантаженні DOM
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    loadTodos(); // 1. Завантажуємо дані
    
    // Якщо дані не завантажились, ініціалізуємо прикладами
    if (todos.length === 0) {
        todos = [
            { id: 1, text: "Вивчити HTML", isDone: true },
            { id: 2, text: "Вивчити CSS", isDone: true },
            { id: 3, text: "Вивчити JavaScript", isDone: false }
        ];
        // Важливо: зберігаємо, щоб при наступному завантаженні вони були
        saveTodos(); 
    }

    render();        // 2. Відображаємо
    updateCounter(); // 3. Оновлюємо лічильники
});