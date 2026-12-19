import { render, screen } from "@testing-library/react";
import App from "./App";

test("redirects anonymous users to the login page", async () => {
  render(<App />);
  expect(
    await screen.findByRole("heading", { name: "Sign In" })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/login");
});
