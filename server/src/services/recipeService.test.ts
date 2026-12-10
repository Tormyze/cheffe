import { getAllRecipes, getRecipeById } from './recipeService';
import { prisma } from '../database/prisma';
import { beforeEach, describe, expect, it, vi, type Mock } from 'vitest';

// mock do banco de dados Prisma
vi.mock('../database/prisma', () => ({
  prisma: {
    recipe: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
    },
  },
}));

describe('Recipe Service - Testes Unitários', () => {
  // dados fictícios no formato do banco (que o Prisma retornaria)
  const dbMockRecipes = [
    {
      id: '1',
      title: 'Bolo de Cenoura',
      imgUrl: 'https://example.com/bolo.jpg',
      category: 'Sobremesas',
      prepTime: 45,
      steps: ['Passo 1', 'Passo 2'],
      user: { id: 'user-1', username: 'paulo_123' },
      ingredients: [
        {
          ingredient: { id: 'ing1', name: 'Farinha' },
          amount: 2,
          unit: 'xícaras',
          description: null,
        },
      ],
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getAllRecipes()', () => {
    it('deve buscar todas as receitas do banco e formatá-las corretamente', async () => {
      // ensina o Prisma mockado a retornar os dados fictícios
      (prisma.recipe.findMany as Mock).mockResolvedValue(dbMockRecipes);

      const result = await getAllRecipes();

      expect(prisma.recipe.findMany).toHaveBeenCalledTimes(1);
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Bolo de Cenoura');
      expect(result[0].ingredients[0].name).toBe('Farinha');
      expect(result[0].user).toEqual({ id: 'user-1', username: 'paulo_123' });
    });
  });

  describe('getRecipeById()', () => {
    it('deve retornar a receita formatada quando encontrar pelo ID', async () => {
      (prisma.recipe.findUnique as Mock).mockResolvedValue(dbMockRecipes[0]);

      const result = await getRecipeById('1');

      expect(prisma.recipe.findUnique).toHaveBeenCalledWith(
        expect.objectContaining({ where: { id: '1' } })
      );
      expect(result).not.toBeNull();
      expect(result?.id).toBe('1');
      expect(result?.user).toEqual({ id: 'user-1', username: 'paulo_123' });
    });

    it('deve retornar user nulo para receitas sem dono', async () => {
      (prisma.recipe.findUnique as Mock).mockResolvedValue({
        ...dbMockRecipes[0],
        user: null,
      });

      const result = await getRecipeById('without-owner');

      expect(result?.user).toBeNull();
    });

    it('deve retornar null se a receita não for encontrada', async () => {
      (prisma.recipe.findUnique as Mock).mockResolvedValue(null);

      const result = await getRecipeById('999');

      expect(result).toBeNull();
    });
  });
});

// nota: Meu primeiro arquivo de teste unitário em Ts com Jest!