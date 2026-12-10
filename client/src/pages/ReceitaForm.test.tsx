import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Recipe } from "../types/recipe";
import {
  createRecipe,
  uploadRecipeImage,
} from "../services/recipeService";
import ReceitaForm from "./ReceitaForm";

const serviceMocks = vi.hoisted(() => ({
  createRecipe: vi.fn(),
  getRecipeById: vi.fn(),
  updateRecipe: vi.fn(),
  uploadRecipeImage: vi.fn(),
}));

vi.mock("../services/recipeService", () => serviceMocks);

const savedRecipe: Recipe = {
  id: "recipe-1",
  title: "Bolo de Cenoura",
  imgUrl: "https://example.com/bolo.jpg",
  category: "Doces",
  prepTime: 30,
  ingredients: [],
  steps: [],
  user: null,
};

const originalCreateObjectURL = Object.getOwnPropertyDescriptor(
  URL,
  "createObjectURL",
);
const originalRevokeObjectURL = Object.getOwnPropertyDescriptor(
  URL,
  "revokeObjectURL",
);

function renderRecipeForm() {
  return render(
    <MemoryRouter initialEntries={["/criar"]}>
      <Routes>
        <Route path="/criar" element={<ReceitaForm />} />
        <Route path="/perfil" element={<p>Perfil após salvar</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

async function fillRequiredFields(
  container: HTMLElement,
  userEventInstance: ReturnType<typeof userEvent.setup>,
) {
  await userEventInstance.type(
    screen.getByLabelText("Título da Receita"),
    "Bolo de Cenoura",
  );
  await userEventInstance.type(
    screen.getByLabelText(/Tempo de Preparo/),
    "30",
  );
  await userEventInstance.selectOptions(
    screen.getByLabelText("Unidade do ingrediente 1"),
    "xícara(s)",
  );
  await userEventInstance.selectOptions(
    screen.getByLabelText("Unidade do ingrediente 2"),
    "xícara(s)",
  );

  const fileInput = container.querySelector<HTMLInputElement>(
    'input[type="file"]',
  );
  if (!fileInput) {
    throw new Error("O campo de upload da imagem não foi renderizado.");
  }

  await userEventInstance.upload(
    fileInput,
    new File(["imagem"], "bolo.png", { type: "image/png" }),
  );
}

describe("ReceitaForm", () => {
  beforeEach(() => {
    serviceMocks.createRecipe.mockReset();
    serviceMocks.getRecipeById.mockReset();
    serviceMocks.updateRecipe.mockReset();
    serviceMocks.uploadRecipeImage.mockReset();
    serviceMocks.uploadRecipeImage.mockResolvedValue({
      url: "https://example.com/bolo.jpg",
      path: "recipes/bolo.jpg",
    });

    Object.defineProperty(URL, "createObjectURL", {
      configurable: true,
      value: vi.fn(() => "blob:receita"),
    });
    Object.defineProperty(URL, "revokeObjectURL", {
      configurable: true,
      value: vi.fn(),
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();

    if (originalCreateObjectURL) {
      Object.defineProperty(URL, "createObjectURL", originalCreateObjectURL);
    } else {
      Reflect.deleteProperty(URL, "createObjectURL");
    }

    if (originalRevokeObjectURL) {
      Object.defineProperty(URL, "revokeObjectURL", originalRevokeObjectURL);
    } else {
      Reflect.deleteProperty(URL, "revokeObjectURL");
    }
  });

  it("cria a receita e redireciona ao perfil após o sucesso", async () => {
    serviceMocks.createRecipe.mockResolvedValue(savedRecipe);
    const userEventInstance = userEvent.setup();
    const { container } = renderRecipeForm();

    await fillRequiredFields(container, userEventInstance);
    await userEventInstance.click(
      screen.getByRole("button", { name: "Criar Receita" }),
    );

    expect(await screen.findByText("Perfil após salvar")).toBeInTheDocument();
    expect(createRecipe).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Bolo de Cenoura",
        prepTime: 30,
        imgUrl: "https://example.com/bolo.jpg",
      }),
    );
    expect(uploadRecipeImage).toHaveBeenCalledOnce();
  });

  it("mostra o erro quando a criação da receita falha", async () => {
    serviceMocks.createRecipe.mockRejectedValue(new Error("Erro de API"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const userEventInstance = userEvent.setup();
    const { container } = renderRecipeForm();

    await fillRequiredFields(container, userEventInstance);
    await userEventInstance.click(
      screen.getByRole("button", { name: "Criar Receita" }),
    );

    expect(
      await screen.findByText(
        "Não foi possível salvar a receita. Tente novamente.",
      ),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Criar Receita" })).toBeEnabled();
    });
  });
});
