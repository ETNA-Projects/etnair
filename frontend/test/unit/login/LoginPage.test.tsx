import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginPage from "../../../src/app/login/page";
import '@testing-library/jest-dom/extend-expect';
import '@testing-library/jest-dom';
import { authService } from "../../../src/services/auth.service";
import { showSuccessToast } from "../../../src/components/Toast/toast.utils";

jest.mock("../../../src/services/auth.service");
jest.mock("../../../src/components/Toast/toast.utils", () => ({
  showSuccessToast: jest.fn(),
  showErrorToast: jest.fn(),
}));

describe("LoginPage", () => {
  it("should render the login form", () => {
    render(<LoginPage />);
    
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mot de passe/i)).toBeInTheDocument();
    expect(screen.getByText(/Se connecter/i)).toBeInTheDocument();
  });

  it("should display an error message when fields are empty", async () => {
    render(<LoginPage />);
    
    userEvent.click(screen.getByText(/se connecter/i));

    await waitFor(() => {
      expect(screen.getByText(/veuillez remplir tous les champs/i)).toBeInTheDocument();
    });
  });

  it("should display an error message for incorrect credentials", async () => {
    render(<LoginPage />);
    
    const mockError = new Error("Email ou mot de passe incorrect.");
    (authService.login as jest.Mock).mockRejectedValue(mockError);

    userEvent.type(screen.getByLabelText(/email/i), "test@example.com");
    userEvent.type(screen.getByLabelText(/mot de passe/i), "wrongpassword");

    userEvent.click(screen.getByText(/se connecter/i));

    await waitFor(() => {
      expect(screen.getByText(/email ou mot de passe incorrect/i)).toBeInTheDocument();
    });
  });

  it("should successfully login when valid credentials are provided", async () => {
    render(<LoginPage />);
    
    const mockUser = { id: 1, email: "test@example.com" };
    (authService.login as jest.Mock).mockResolvedValue(mockUser);

    userEvent.type(screen.getByLabelText(/email/i), "test@example.com");
    userEvent.type(screen.getByLabelText(/mot de passe/i), "correctpassword");

    userEvent.click(screen.getByText(/se connecter/i));

    await waitFor(() => {
      expect(showSuccessToast).toHaveBeenCalledWith("Vous êtes connecté.");
    });
  });
});
