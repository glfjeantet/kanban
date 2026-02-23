document.addEventListener(
  "DOMContentLoaded",
  () => {
    const add_button = document.getElementById("add_button");
    const text_input = document.getElementById("text_input");
    const todo_list = document.getElementById("todo_list");
    const doing_list = document.getElementById("doing_list");
    const done_list = document.getElementById("done_list");
    const panel_lists = [todo_list, doing_list, done_list];

    const move_up = (item) => {
      const previous_item = item.previousElementSibling;
      if (previous_item !== null) {
        item.parentElement.insertBefore(item, previous_item);
      }
    };

    const move_down = (item) => {
      const next_item = item.nextElementSibling;
      if (next_item !== null) {
        item.parentElement.insertBefore(next_item, item);
      }
    };

    const move_horizontal = (item, direction) => {
      const current_list = item.parentElement;
      const current_index = panel_lists.indexOf(current_list);
      const target_index = current_index + direction;

      if (target_index >= 0 && target_index < panel_lists.length) {
        panel_lists[target_index].append(item);
      }
    };

    const delete_item = (item) => {
      item.remove();
    };

    const make_control_button = (label, title, on_click) => {
      const control_button = document.createElement("button");
      control_button.type = "button";
      control_button.classList.add("item_button");
      control_button.textContent = label;
      control_button.title = title;
      control_button.addEventListener(
        "click",
        (event) => {
          event.stopPropagation();
          on_click();
        }
      );
      return control_button;
    };

    const make_item = (text) => {
      const item = document.createElement("div");
      item.classList.add("item");

      const item_text = document.createElement("div");
      item_text.classList.add("item_text");
      item_text.textContent = text;

      const item_controls = document.createElement("div");
      item_controls.classList.add("item_controls");

      item_controls.append(
        make_control_button("^", "Move up", () => move_up(item)),
        make_control_button("v", "Move down", () => move_down(item)),
        make_control_button("<", "Move left", () => move_horizontal(item, -1)),
        make_control_button(">", "Move right", () => move_horizontal(item, 1)),
        make_control_button("X", "Delete", () => delete_item(item))
      );

      item_controls.lastElementChild.classList.add("delete_button");
      item.append(item_text, item_controls);
      return item;
    };

    const add_todo = () => {
      let input = text_input.value.trim();
      if ( !(input === "") ){
        text_input.value = "";
        let new_todo = make_item(input);
        todo_list.append(new_todo);
      }
    };

    add_button.addEventListener(
      "click",
      add_todo
    );

    text_input.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          add_todo();
        }
      }
    );
  }
)
