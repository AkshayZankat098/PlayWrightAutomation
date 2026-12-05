import { apps } from "../../config/apps.js";

export class TodoMVCPage {

  constructor(page) {
    
    this.page = page;
    this.newTodoInput = page.getByPlaceholder("What needs to be done?");
    this.todoItems = page.getByTestId("todo-item");
    this.activeFilter = page.getByRole("link", { name: "Active" });
    this.completedFilter = page.getByRole("link", { name: "Completed" });
  }

  async open() {
    await this.page.goto(apps.todomvc.baseURL);
  }

  async addTodo(text) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press("Enter");
  }

  async completeTodo(text) {
    await this.todoItem(text).getByRole("checkbox").check();
  }

  async deleteTodo(text) {
    const todo = this.todoItem(text);
    await todo.hover();
    await todo.getByRole("button", { name: "Delete" }).click();
  }

  async showActiveTodos() {
    await this.activeFilter.click();
  }

  async showCompletedTodos() {
    await this.completedFilter.click();
  }

  todoItem(text) {
    return this.todoItems.filter({ hasText: text });
  }
}
