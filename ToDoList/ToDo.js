function updateCount() {
    let total = document.getElementById("taskList").children.length;
    document.getElementById("taskCount").innerHTML =
        "Total Tasks: " + total;
}

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskName = taskInput.value;

    if (taskName.trim() == "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");
    let span = document.createElement("span");

    span.innerHTML = taskName;

    let completeBtn = document.createElement("button");
    completeBtn.innerHTML = "Done";

    completeBtn.onclick = function () {
        span.classList.toggle("completed");
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        updateCount();
    };

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";

    updateCount();
}