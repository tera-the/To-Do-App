const presentDay = document.getElementById("date");
const cheerUp = document.getElementById("inspiration-text");
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const filters = document.querySelectorAll(".filter");
const emptyState = document.querySelector(".empty-state");
const clearCompletedBtn = document.getElementById("clear-completed")
const itemsLeft = document.getElementById("items-left");
const todoList = document.getElementById("todos-list");
const themeSwitch = document.getElementById("theme-switch");
const today = document.getElementById("present");

let todos = [];
let currentFilter = "all";

const cheerUpTextsRu = [
    "Сегодня — лучший день, чтобы начать!",
    "Твои усилия не пропадут зря.",
    "Делай маленькие шаги, но каждый день.",
    "Ты сильнее, чем думаешь.",
    "Каждый день — это новый шанс.",
    "Сначала тяжело, потом привычка.",
    "Не сдавайся, пока не достигнешь цели.",
    "Будь настойчивым — и всё получится.",
    "Мечтай смело, действуй уверенно.",
    "Результат приходит к тем, кто работает.",
    "Твои мечты стоят того, чтобы бороться.",
    "Успех — это привычка, а не случайность.",
    "Не откладывай счастье на завтра.",
    "Ошибки — это часть пути, не бойся их.",
    "Кто верит в себя, тот добьётся всего.",
    "Лучшее время действовать — прямо сейчас.",
    "Ты на шаг ближе к цели, чем вчера.",
    "Всё великое начинается с малого.",
    "Секрет успеха — в ежедневных усилиях.",
    "Верь в процесс, а не только в результат."
];

const cheerUpTextsEn = [
    "Stay positive, work hard, make it happen!",
    "Every day is a new beginning.",
    "Push yourself, because no one else will do it for you.",
    "Believe you can and you're halfway there.",
    "Dream it. Wish it. Do it.",
    "Don’t stop until you’re proud.",
    "Success is the sum of small efforts, repeated daily.",
    "Your only limit is your mind.",
    "Small steps every day lead to big results.",
    "Focus on progress, not perfection.",
    "Great things never come from comfort zones.",
    "Discipline is the bridge between goals and success.",
    "Keep going. Each step may get harder, but don’t stop.",
    "Winners are not people who never fail, but who never quit.",
    "Start where you are. Use what you have. Do what you can.",
    "Hard work beats talent when talent doesn’t work hard.",
    "Dream big, start small, act now.",
    "Consistency creates confidence.",
    "Your future is created by what you do today, not tomorrow.",
    "Success starts with self-discipline."
];


const userLang = navigator.language || navigator.userLanguage;
const isRu = userLang.startsWith("ru");
// const userLang = "en-US";
// const isRu = false;

themeSwitch.addEventListener("click", changeTheme);
addTaskBtn.addEventListener("click", () => addTodo(taskInput.value));
taskInput.addEventListener("keydown", (e) => { if (e.key === "Enter") addTodo(taskInput.value) });
clearCompletedBtn.addEventListener("click", clearCompleted);

filters.forEach((filter) => {
    filter.addEventListener("click", () => {
        setActiveFilter(filter.getAttribute("data-filter"));
    });
});

const formatter = new Intl.DateTimeFormat(userLang, {
    month: "long",
    day: "numeric",
    year: "numeric"
});
presentDay.textContent = formatter.format(new Date());

let lastCheerUpIndex = -1;

function setCheerUpText() {
    const texts = isRu ? cheerUpTextsRu : cheerUpTextsEn;
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * texts.length);
    } while (randomIndex === lastCheerUpIndex && texts.length > 1);

    cheerUp.textContent = texts[randomIndex];
    lastCheerUpIndex = randomIndex;
}

function changeTheme() {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeSwitch.classList.remove("fa-sun");
        themeSwitch.classList.add("fa-moon");
    } else {
        localStorage.setItem("theme", "light");
        themeSwitch.classList.remove("fa-moon");
        themeSwitch.classList.add("fa-sun");
    }
}

function setActiveFilter(attribute) {
    currentFilter = attribute;
    filters.forEach(item => {
        if (item.getAttribute("data-filter") === attribute) item.classList.add("active");
        else item.classList.remove("active");
    });
    renderTodos();
}

function addTodo(input) {
    if (input.trim() === "") return;
    const todo = { id: Date.now(), text: input, completed: false };
    todos.push(todo);
    saveTodos();
    renderTodos();
    taskInput.value = "";
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
    updateItemsCount();
    checkEmptyState();
}

function updateItemsCount() {
    const uncompletedTodos = todos.filter(todo => !todo.completed);
    if (isRu) {
        itemsLeft.textContent = `${uncompletedTodos.length} дел${uncompletedTodos.length === 1 ? "о" : uncompletedTodos.length >= 2 && uncompletedTodos.length <= 4 ? "а" : ""} осталось`;
    } else {
        itemsLeft.textContent = `${uncompletedTodos.length} item${uncompletedTodos.length !== 1 ? "s" : ""} left`;
    }
}

function checkEmptyState() {
    const filteredTodos = filterTodos(currentFilter);
    if (filteredTodos.length === 0) emptyState.classList.remove("hidden");
    else emptyState.classList.add("hidden");
}

function filterTodos(filter) {
    switch (filter) {
        case "active": return todos.filter(todo => !todo.completed);
        case "completed": return todos.filter(todo => todo.completed);
        default: return todos;
    }
}

function renderTodos() {
    todoList.innerHTML = "";
    const filteredTodos = filterTodos(currentFilter);
    filteredTodos.forEach((todo) => {
        const todoItem = document.createElement("li");
        todoItem.classList.add("todo-item");
        if (todo.completed) todoItem.classList.add("completed");

        const checkBoxContainer = document.createElement("label");
        checkBoxContainer.classList.add("checkbox-container");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("todo-checkbox");
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", () => toggleTodo(todo.id));

        const checkmark = document.createElement("span");
        checkmark.classList.add("checkmark");

        checkBoxContainer.appendChild(checkbox);
        checkBoxContainer.appendChild(checkmark);

        const todoText = document.createElement("span");
        todoText.classList.add("todo-item-text");
        todoText.textContent = todo.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

        todoItem.appendChild(checkBoxContainer);
        todoItem.appendChild(todoText);
        todoItem.appendChild(deleteBtn);

        todoList.appendChild(todoItem);
    });
}

function toggleTodo(id) {
    todos = todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo);
    saveTodos();
    renderTodos();
}

function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

function loadTodos() {
    const storedTodos = localStorage.getItem("todos");
    if (storedTodos) todos = JSON.parse(storedTodos);
    renderTodos();
}

function localizeUI() {
    if (isRu) {
        today.textContent = "Сегодня";
        taskInput.placeholder = "Что тебе нужно сделать?";
        filters[0].textContent = "Все";
        filters[1].textContent = "Активные";
        filters[2].textContent = "Завершённые";
        emptyState.innerHTML = `<i class="fas fa-clipboard-list"></i><p>Здесь пока нет задач</p>`;
        clearCompletedBtn.textContent = "Очистить выполненные";
    } else {
        taskInput.placeholder = "What do you need to do?";
        filters[0].textContent = "All";
        filters[1].textContent = "Active";
        filters[2].textContent = "Completed";
        emptyState.innerHTML = `<i class="fas fa-clipboard-list"></i><p>No tasks here yet</p>`;
        clearCompletedBtn.textContent = "Clear completed";
    }
}

window.addEventListener("DOMContentLoaded", () => {
    loadTodos();
    updateItemsCount();
    checkEmptyState();
    setCheerUpText();
    localizeUI();

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeSwitch.classList.remove("fa-sun");
        themeSwitch.classList.add("fa-moon");
    } else {
        themeSwitch.classList.remove("fa-moon");
        themeSwitch.classList.add("fa-sun");
    }
});
