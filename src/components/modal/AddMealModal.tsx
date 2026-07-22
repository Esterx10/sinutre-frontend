import { useState, useMemo, useEffect } from 'react';
import type { FoodItem } from '@/types/meal';
import { MealItemForm } from './MealItemForm';
import { MealItemsTable } from './MealItemsTable';
import { MealMacrosSummary } from './MealMacrosSummary';
import { MealMetadataForm } from './MealMetadataForm';
import { MealCategory } from '@/types/meal';
import { MEAL_CATEGORY_BY_ID } from '@/constants/mealCategories';
import { createMeal } from '@/services/mealService';

import { MealState } from '@/types/meal';

interface AddMealModalProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  typeMeal: MealCategory | null;
  onMealCreated: () => Promise<void>;
}

const EMPTY_MEAL: MealState = {
  description: '',
  type: '' as MealCategory,
  eatTime: '',
};

export function AddMealModal({
  open,
  typeMeal,
  onClose,
  //onSave,
  onMealCreated,
}: AddMealModalProps) {
  // Todos os hooks ficam ANTES de qualquer return condicional.
  const category = typeMeal ? MEAL_CATEGORY_BY_ID[typeMeal] : null;

  const [meal, setMeal] = useState<MealState>(EMPTY_MEAL);
  const [items, setItems] = useState<FoodItem[]>([]);

  // Sempre que o modal for aberto com uma nova categoria, reseta o formulário.
  // (sem isso, ao fechar e reabrir o modal os itens/descrição da vez anterior ficam presos)
  useEffect(() => {
    if (open && category) {
      setMeal({
        description: '',
        type: category.id,
        eatTime: '',
      });
      setItems([]);
    }
  }, [open, category]);

  const macros = useMemo(
    () =>
      items.reduce(
        (acc, item) => {
          acc.carbs += item.carbs;
          acc.proteins += item.protein;
          acc.fats += item.fat;
          acc.calories += item.calories;

          return acc;
        },
        {
          carbs: 0,
          proteins: 0,
          fats: 0,
          calories: 0,
          caloriesGoal: 0,
        },
      ),
    [items],
  );

  function handleAddItem(item: FoodItem) {
    setItems((current) => [...current, item]);
  }

  function handleRemoveItem(item: FoodItem) {
    setItems((current) => current.filter((x) => x.id !== item.id));
  }

  async function handleSaveMeal() {
    await createMeal({
      ...meal,
      items: items.map((item) => ({
        foodId: item.foodId,
        grams: item.grams,
      })),
    });

    await onMealCreated();

    onClose();
  }

  // Só depois de todos os hooks é que decidimos não renderizar nada.
  if (!typeMeal || !category) {
    return null;
  }

  return (
    <div className={`modal ${open ? 'modal-open' : ''}`} role="dialog">
      <div className="modal-box max-w-6xl">
        <h2 className="text-3xl font-semibold mb-6">Adicionar Refeição</h2>

        <MealMacrosSummary macros={macros} />
        <MealMetadataForm meal={meal} setMeal={setMeal} />

        <div className="mb-4">
          <h3 className="text-lg font-semibold mb-4">Itens da Refeição</h3>
          <MealItemForm onAdd={handleAddItem} />
        </div>

        <MealItemsTable items={items} onRemove={handleRemoveItem} />

        <div className="modal-action">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSaveMeal}>
            Salvar refeição
          </button>
        </div>
      </div>
    </div>
  );
}
