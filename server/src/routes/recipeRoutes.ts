import { Router } from "express";
import {
  checkHealth,
  deleteRecipe,
  editRecipe,
  getMyRecipes,
  getRecipeById,
  getRecipes,
  postRecipe,
} from "../controller/recipeController";
import { authenticateToken } from "../middlewares/authMiddleware";

const router = Router();

// monitoramento e keep-alive
router.get("/health", checkHealth);

router.get("/", getRecipes);
router.get("/mine", authenticateToken, getMyRecipes);
router.get("/:id", getRecipeById);

router.post("/", authenticateToken, postRecipe);
router.patch("/:id", authenticateToken, editRecipe);
router.delete("/:id", authenticateToken, deleteRecipe);

export default router;

// recipeRoutes.ts - arquivo das rotas da API
