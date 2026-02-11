console.log("Script loaded successfully ✅");

function addTask() {
    console.log("Add button clicked");

    let input = document.getElementById("taskInput");
    let task = input.value;

    console.log("User entered task:", task);

    if (task === "") {
        console.log("Empty task detected ❌");
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    console.log("New task element created");

    li.onclick = function () {
        console.log("Task removed:", this.textContent);
        this.remove();  
    };

    document.getElementById("taskList").appendChild(li);

    console.log("Task added to list ✅");

    input.value = "";
    console.log("Input field cleared");
}
