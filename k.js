document.addEventListener(
  "DOMContentLoaded",
  () => {
    const add_button = document.getElementById("add_button");
    const text_input = document.getElementById("text_input");
    const todo_list = document.getElementById("todo_list");
    const doing_list = document.getElementById("doing_list");
    const done_list = document.getElementById("done_list");
    const panel_lists = [todo_list, doing_list, done_list];
    const add_button_default_text = "ADD TO-DO";
    const add_button_delete_text = "DELETE TO-DO";
    let dragged_item = null;

    const set_delete_mode = (enabled) => {
      if (enabled) {
        add_button.classList.add("delete_mode");
        add_button.textContent = add_button_delete_text;
      } else {
        add_button.classList.remove("delete_mode");
        add_button.classList.remove("delete_target");
        add_button.textContent = add_button_default_text;
      }
    };

    const get_insert_before_item = (list, mouse_y) => {
      const items = Array.from(list.querySelectorAll(".item:not(.dragging)"));
      let closest_offset = Number.NEGATIVE_INFINITY;
      let closest_item = null;

      items.forEach((item) => {
        const item_box = item.getBoundingClientRect();
        const item_offset = mouse_y - (item_box.top + item_box.height / 2);
        if (item_offset < 0 && item_offset > closest_offset) {
          closest_offset = item_offset;
          closest_item = item;
        }
      });

      return closest_item;
    };

    const register_drag_handlers = (item) => {
      item.draggable = true;

      item.addEventListener(
        "dragstart",
        (event) => {
          dragged_item = item;
          item.classList.add("dragging");
          set_delete_mode(true);
          if (event.dataTransfer !== null) {
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", item.textContent);
          }
        }
      );

      item.addEventListener(
        "dragend",
        () => {
          item.classList.remove("dragging");
          dragged_item = null;
          set_delete_mode(false);
        }
      );
    };

    const make_item = (text) => {
      const new_item = document.createElement("div");
      new_item.classList.add("item");
      new_item.textContent = text;
      register_drag_handlers(new_item);
      return new_item;
    };

    const add_todo = () => {
      let input = text_input.value.trim();
      if ( !(input === "") ){
        text_input.value = "";
        let new_todo = make_item(input);
        todo_list.append(new_todo);
      }
    };

    panel_lists.forEach((list) => {
      list.addEventListener(
        "dragover",
        (event) => {
          if (dragged_item === null) {
            return;
          }
          event.preventDefault();
          const before_item = get_insert_before_item(list, event.clientY);
          if (before_item === null) {
            list.append(dragged_item);
          } else {
            list.insertBefore(dragged_item, before_item);
          }
        }
      );

      list.addEventListener(
        "drop",
        (event) => {
          if (dragged_item !== null) {
            event.preventDefault();
          }
        }
      );
    });

    add_button.addEventListener(
      "dragover",
      (event) => {
        if (dragged_item !== null) {
          event.preventDefault();
          add_button.classList.add("delete_target");
        }
      }
    );

    add_button.addEventListener(
      "dragleave",
      () => {
        add_button.classList.remove("delete_target");
      }
    );

    add_button.addEventListener(
      "drop",
      (event) => {
        if (dragged_item !== null) {
          event.preventDefault();
          dragged_item.remove();
          dragged_item = null;
          set_delete_mode(false);
        }
      }
    );

    document.querySelectorAll(".item").forEach(register_drag_handlers);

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
