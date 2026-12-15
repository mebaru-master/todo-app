/**
 * TODOリストの表示（DOM操作）を担当する。
 */
const TodoView = {
  /** 完了済みのTODOに付けるクラス名 */
  COMPLETED_CLASS_NAME: "is-completed",

  /**
   * リストに1件のTODOを追加する。
   * textContent を使うので、入力に HTML が含まれていても安全に表示される。
   * @param {HTMLUListElement} listElement 追加先のリスト
   * @param {string} text TODOの内容
   */
  appendItem(listElement, text) {
    const item = document.createElement("li");
    item.className = "todo-item";

    const label = document.createElement("label");
    label.className = "todo-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.addEventListener("change", () => {
      item.classList.toggle(this.COMPLETED_CLASS_NAME, checkbox.checked);
    });

    const textElement = document.createElement("span");
    textElement.className = "todo-text";
    textElement.textContent = text;

    label.append(checkbox, textElement);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "todo-delete-button";
    deleteButton.textContent = "削除";
    deleteButton.setAttribute("aria-label", `「${text}」を削除`);
    deleteButton.addEventListener("click", () => {
      item.remove();
    });

    item.append(label, deleteButton);
    listElement.appendChild(item);
  },
};
