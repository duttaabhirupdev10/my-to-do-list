const todoInput = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");
const clearBtn = document.querySelector("#clearBtn");

// Add Todo
addBtn.addEventListener("click", function () {
    const todoText = todoInput.value.trim();

    if (todoText === "") return;

    const li = document.createElement("li");
    li.innerText = todoText;

    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";

    delBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(delBtn);
    todoList.appendChild(li);

    todoInput.value = "";
});

// Clear all todos
clearBtn.addEventListener("click", function () {
    todoList.innerHTML = "";
});
