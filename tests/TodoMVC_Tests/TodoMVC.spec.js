import { test, expect } from "@playwright/test";
import { TodoMVCPage } from "../../pages/TodoMVC_POMs/TodoMVC.js";

test.beforeEach(async ({ page }) => {
  await new TodoMVCPage(page).open();
});

test("Add a todo item @smoke @regression", async ({ page }) => {
  
  const todoPage = new TodoMVCPage(page);

  await todoPage.addTodo("Prepare interview examples");

  await expect(todoPage.todoItems).toHaveCount(1);
  await expect(todoPage.todoItem("Prepare interview examples")).toBeVisible();
});

test("Complete a todo item @smoke @regression", async ({ page }) => {
  const todoPage = new TodoMVCPage(page);

  await todoPage.addTodo("Review Playwright fixtures");
  await todoPage.completeTodo("Review Playwright fixtures");

  await expect(todoPage.todoItem("Review Playwright fixtures")).toHaveClass(
    /completed/,
  );
});

test("Delete a todo item @regression", async ({ page }) => {
  const todoPage = new TodoMVCPage(page);

  await todoPage.addTodo("Remove this item");
  await todoPage.deleteTodo("Remove this item");

  await expect(todoPage.todoItems).toHaveCount(0);
});

test("Filter to show only completed todos @regression", async ({ page }) => {
  const todoPage = new TodoMVCPage(page);

  await todoPage.addTodo("Completed task");
  await todoPage.addTodo("Active task");
  await todoPage.completeTodo("Completed task");
  await todoPage.showCompletedTodos();

  await expect(todoPage.todoItems).toHaveCount(1);
  await expect(todoPage.todoItem("Completed task")).toBeVisible();
  await expect(todoPage.todoItem("Active task")).toHaveCount(0);
});
