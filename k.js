document.addEventListener(
  "DOMContentLoaded",
  () => {
    const add_button = document.getElementById("add_button");
    const text_input = document.getElementById("text_input");
    const todo_list = document.getElementById("todo_list");

    add_button.addEventListener(
      "click",
      () => {
        let input = text_input.value.trim();
        if ( !(input === "") ){
          text_input.value = "";
          let new_todo = document.createElement("div");
          new_todo.classList.add("item");
          new_todo.textContent = input;
          todo_list.append(new_todo);
        }
      }
    )
  }
)
