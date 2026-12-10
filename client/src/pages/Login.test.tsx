import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthProvider } from "../contexts/AuthContext.tsx";
import Login from "./Login";

const serviceMocks = vi.hoisted(() => ({
  getProfile: vi.fn(),
  loginUser: vi.fn(),
  registerUser: vi.fn(),
}));

vi.mock("../services/recipeService", () => serviceMocks);

const user = {
  id: "user-1",
  name: "Usuário Teste",
  username: "usuario_teste",
  bio: "",
  email: "teste@cheffe.com",
};

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={["/login"]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<p>Página inicial</p>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe("Login", () => {
  beforeEach(() => {
    localStorage.clear();
    serviceMocks.getProfile.mockReset();
    serviceMocks.loginUser.mockReset();
    serviceMocks.registerUser.mockReset();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("autentica, persiste os dados e navega para a página inicial", async () => {
    serviceMocks.loginUser.mockResolvedValue({ user, token: "token-teste" });
    const userEventInstance = userEvent.setup();

    renderLogin();

    await userEventInstance.type(
      screen.getByLabelText("Email"),
      "teste@cheffe.com",
    );
    await userEventInstance.type(screen.getByLabelText("Senha"), "senha123");
    await userEventInstance.click(
      screen.getByRole("button", { name: "Login" }),
    );

    expect(await screen.findByText("Página inicial")).toBeInTheDocument();
    expect(serviceMocks.loginUser).toHaveBeenCalledWith({
      email: "teste@cheffe.com",
      password: "senha123",
    });
    expect(localStorage.getItem("@cheffe:token")).toBe("token-teste");
    expect(localStorage.getItem("@cheffe:user")).toBe(JSON.stringify(user));
  });

  it("exibe a mensagem retornada pela API quando o login falha", async () => {
    serviceMocks.loginUser.mockRejectedValue({
      isAxiosError: true,
      response: { data: { message: "E-mail ou senha inválidos." } },
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
    const userEventInstance = userEvent.setup();

    renderLogin();

    await userEventInstance.type(
      screen.getByLabelText("Email"),
      "teste@cheffe.com",
    );
    await userEventInstance.type(screen.getByLabelText("Senha"), "senha-errada");
    await userEventInstance.click(
      screen.getByRole("button", { name: "Login" }),
    );

    expect(
      await screen.findByText("E-mail ou senha inválidos."),
    ).toBeInTheDocument();
    expect(localStorage.getItem("@cheffe:token")).toBeNull();
  });
});
