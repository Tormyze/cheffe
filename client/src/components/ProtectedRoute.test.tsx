import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "../hooks/useAuth";
import ProtectedRoute from "./ProtectedRoute";

vi.mock("../hooks/useAuth", () => ({
  useAuth: vi.fn(),
}));

function renderProtectedRoute() {
  return render(
    <MemoryRouter initialEntries={["/perfil"]}>
      <Routes>
        <Route path="/login" element={<p>Página de login</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/perfil" element={<p>Área autenticada</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    vi.mocked(useAuth).mockReset();
  });

  afterEach(() => {
    cleanup();
  });

  it("mostra o estado de carregamento enquanto verifica a autenticação", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      isAuthenticated: false,
      loading: true,
      signIn: vi.fn(),
      signUp: vi.fn(),
      updateUser: vi.fn(),
      signOut: vi.fn(),
    });

    renderProtectedRoute();

    expect(screen.getByText("Carregando...")).toBeInTheDocument();
    expect(screen.queryByText("Área autenticada")).not.toBeInTheDocument();
  });

  it("redireciona usuários não autenticados para o login", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      isAuthenticated: false,
      loading: false,
      signIn: vi.fn(),
      signUp: vi.fn(),
      updateUser: vi.fn(),
      signOut: vi.fn(),
    });

    renderProtectedRoute();

    expect(screen.getByText("Página de login")).toBeInTheDocument();
  });

  it("permite o acesso quando o usuário está autenticado", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: {
        id: "user-1",
        name: "Usuário Teste",
        username: "usuario_teste",
        bio: "",
        email: "teste@cheffe.com",
      },
      isAuthenticated: true,
      loading: false,
      signIn: vi.fn(),
      signUp: vi.fn(),
      updateUser: vi.fn(),
      signOut: vi.fn(),
    });

    renderProtectedRoute();

    expect(screen.getByText("Área autenticada")).toBeInTheDocument();
  });
});
