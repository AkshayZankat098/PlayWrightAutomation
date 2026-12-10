import { test, expect } from '../Fixtures/todoMVC.js';


test("Add a todo item", async ({ TodoMVCPage }) => {

  console.log("Test Case 01 Started : Add a todo item");
  await TodoMVCPage.open();
  await TodoMVCPage.addTodo("Prepare interview examples");
  await expect(TodoMVCPage.todoItems).toHaveCount(1);
  await expect(TodoMVCPage.todoItem("Prepare interview examples")).toBeVisible();
  console.log("Test Case 01 END");

});

test("Complete a todo item", async ({ TodoMVCPage }) => {

  console.log("Test Case 02 Started : Complete a todo item");
  await TodoMVCPage.open();
  await TodoMVCPage.addTodo("Review Playwright fixtures");
  await TodoMVCPage.completeTodo("Review Playwright fixtures");
  await expect(TodoMVCPage.todoItem("Review Playwright fixtures")).toHaveClass(/completed/);
  console.log("Test Case 02 END");

});

test("Delete a todo item", async ({ TodoMVCPage }) => {

  console.log("Test Case 03 Started : Delete a todo item");
  await TodoMVCPage.open();
  await TodoMVCPage.addTodo("Remove this item");
  await TodoMVCPage.deleteTodo("Remove this item");
  await expect(TodoMVCPage.todoItems).toHaveCount(0);
  console.log("Test Case 03 END");

});

test("Filter to show only completed todos", async ({ TodoMVCPage }) => {

  console.log("Test Case 04 Started : Filter to show only completed todos");
  await TodoMVCPage.open();
  await TodoMVCPage.addTodo("Completed task");
  await TodoMVCPage.addTodo("Active task");
  await TodoMVCPage.completeTodo("Completed task");
  await TodoMVCPage.showCompletedTodos();
  await expect(TodoMVCPage.todoItem("Completed task")).toBeVisible();
  await expect(TodoMVCPage.todoItem("Active task")).toHaveCount(0);
  console.log("Test Case 04 END");
  
});