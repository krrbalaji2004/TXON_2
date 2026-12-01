const taskForm=document.getElementById("task")
const taskInput=document.getElementById("input")
const taskList=document.getElementById("list");
let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let task = taskInput.value.trim();
    if (task === "") {
        alert("Enter a task");
        return;
    }
    tasks.push({
        name: task,
        completed: false
    });
    taskInput.value = "";
    saveTasks();
});
function displayTasks() {
    taskList.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");
        li.textContent = tasks[i].name;
        if (tasks[i].completed) {
            li.classList.add("completed");
        }
        li.addEventListener("click", function() {
            tasks[i].completed = !tasks[i].completed;
            saveTasks();
        });
        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.classList.add("delete");
        btn.addEventListener("click", function(event) {
            event.stopPropagation();
            tasks.splice(i, 1);
            saveTasks();
        });
        li.appendChild(btn);
        taskList.appendChild(li);
    }
}
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

displayTasks();