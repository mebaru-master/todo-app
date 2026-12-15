/**
 * アプリの起点。フォームのイベントを受けて TodoView に表示を任せる。
 */
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (text === "") {
    return;
  }

  TodoView.appendItem(list, text);
  input.value = "";
  input.focus();
});
