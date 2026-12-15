/**
 * TODOリストの表示（DOM操作）を担当する。
 */
const TodoView = {
  /**
   * リストに1件のTODOを追加する。
   * textContent を使うので、入力に HTML が含まれていても安全に表示される。
   * @param {HTMLUListElement} listElement 追加先のリスト
   * @param {string} text TODOの内容
   */
  appendItem(listElement, text) {
    const item = document.createElement("li");
    item.className = "todo-item";
    item.textContent = text;
    listElement.appendChild(item);
  },
};
