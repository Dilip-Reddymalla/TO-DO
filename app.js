let btn = document.querySelector("#Addtask");
let btn1 = document.querySelector("#Addtask");


btn.addEventListener("click", function() {
    const input = document.getElementById("taskText").value;
    const list = document.querySelector(".task-list");
    if(input !== ""){
        list.innerHTML += `<div class="item">${input}\n<button class="done">done</button>\n<button class="remove">remove</button></div>`;
        document.getElementById("taskText").value = "";
    }else{
        alert("Please enter a task");
    }
});

const pendingTasks = document.getElementById("pending-tasks");
const completedTasks = document.getElementById("completed-tasks");

pendingTasks.addEventListener("click", function (e) {
    if (e.target.classList.contains("done")) {
        const taskItem = e.target.parentElement;

        taskItem.querySelector(".done").remove();
        taskItem.querySelector(".remove").remove();

        taskItem.classList.add("completed");

        completedTasks.appendChild(taskItem);

    }
    if (e.target.classList.contains("remove")) {
        const taskItem = e.target.parentElement;

        taskItem.querySelector(".done").remove();
        taskItem.querySelector(".remove").remove();

        taskItem.remove();
    }
});


