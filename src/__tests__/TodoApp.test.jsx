import React from "react";
import { render, screen } from "@testing-library/react";
import TodoApp from "../ToDoApp";

test("display heading", () => {
  render(<TodoApp />);

  const heading = screen.getByRole("heading", { level: 1, name: "To-Do App" });

  expect(heading).toBeVisible();
});
