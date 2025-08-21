const scriptTodo = document.getElementById("todo-input");
const scriptList = document.getElementById("todo-list");
const addTodoButton = document.getElementById("addButton");
const clearTodo = document.getElementById("todoButton");

function fetchToDo() {
  const todoText = scriptTodo.value.trim();
  if (todoText === "") {
    alert("Enter a task");
    return;
  }

  const list = document.createElement("li");
  list.classList.add("new-list");
  list.innerHTML = `
             <label class="todo-main">
          <input class="input" type="checkbox" />
          <span class="todo-text"> ${todoText}</span>
          </label>
          <button class="btn" >Delete</button>
        `;
  scriptList.appendChild(list);

  const deleteTodoButton = list.querySelector(".btn");
  deleteTodoButton.addEventListener("click", function () {
    list.remove();
  });

  scriptTodo.value = "";
}
addTodoButton.addEventListener("click", function () {
  fetchToDo();
});

clearTodo.addEventListener("click", function () {
  scriptList.innerHTML = "";
});
