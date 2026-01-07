import { render, screen } from "@testing-library/vue";
import LoginView from "./LoginView.vue";

test("renderiza título Login", () => {
  render(LoginView);
  expect(screen.getByText("Login")).toBeTruthy();
});
