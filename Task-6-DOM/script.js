const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

const totalTasks = document.querySelector("#totalTasks");
const completedTasks = document.querySelector("#completedTasks");

const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);

function addTask(){

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter a task");
        return;
    }

    let obj={
        id: Date.now(),
        text,
        completed:false
    }

    tasks.push(obj);

    taskInput.value = "";

    saveTasks();
    renderTasks(getActiveFilter());
}

function renderTasks(filter="all"){

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(filter === "completed"){
        filteredTasks = tasks.filter(task => task.completed);
    }

    if(filter === "pending"){
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if(filteredTasks.length === 0){
        taskList.innerHTML =
        `<p class="empty">No tasks found</p>`;
    }

    filteredTasks.forEach(task => {

        const div = document.createElement("div");

        div.classList.add("task-item");

        if(task.completed){
            div.classList.add("completed");
        }

        div.innerHTML = `
            <span class="task-text">${task.text}</span>

            <div class="actions">
                <button class="done-btn" data-id="${task.id}">${task.completed ? "Undo" : "Done"} </button>

                <button class="delete-btn" data-id="${task.id}"> Delete</button>
            </div>
        `;

        taskList.appendChild(div);
    });

    updateStats();   
}

function getActiveFilter(){
    return document.querySelector(".filter-btn.active").dataset.filter;
}

function updateStats(){

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = tasks.filter(task => task.completed).length;
}

taskList.addEventListener("click",(e)=>{

    const id = Number(e.target.dataset.id);

    if(e.target.classList.contains("done-btn")){

        tasks = tasks.map(task => {

            if(task.id === id){
                task.completed = !task.completed;
            }

            return task;
        });

        saveTasks();
        renderTasks(getActiveFilter());
    }

    if(e.target.classList.contains("delete-btn")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        renderTasks(getActiveFilter());
    }
});

filterBtns.forEach(btn => {

    btn.addEventListener("click",()=>{

        filterBtns.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        renderTasks(btn.dataset.filter);
    });
});

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}