import React from "react";
import { render, screen } from "@testing-library/react";
import LoginPage from "@/app/login/page";

test("should render the login form", () => {
  render(<LoginPage />);
  const emailInput = screen.getByLabelText(/Email/i);
  expect(emailInput).toBeInTheDocument();
});