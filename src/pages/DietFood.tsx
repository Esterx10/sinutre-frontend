import { useEffect, useState } from 'react';
import { Plus, Trash, PencilSimple } from '@phosphor-icons/react';
import { SimpleHeader } from '@/components/layout/SimpleHeader';
import { AddFoodModal } from '@/components/modal/AddFoodModal';
import { getFoods, deleteFood } from '@/services/foodService';
import type { Food } from '@/types/food';

const MODAL_ID = 'create-food-modal';

export function DietFoodPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editingFood, setEditingFood] = useState<Food | null>(null);

  async function loadFoods() {
    try {
      const data = await getFoods();
      setFoods(data);
    } finally {
      setLoading(false);
    }
  }

  function openCreateModal() {
    setEditingFood(null);
    (
      document.getElementById(MODAL_ID) as HTMLDialogElement
    )?.showModal();
  }

  function openEditModal(food: Food) {
    setEditingFood(food);
    (
      document.getElementById(MODAL_ID) as HTMLDialogElement
    )?.showModal();
  }

  async function handleDelete(food: Food) {
    const confirmed = window.confirm(
      `Excluir "${food.name}"? Essa ação não pode ser desfeita.`,
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(food.id);
      await deleteFood(food.id);
      await loadFoods();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Não foi possível excluir o alimento.';
      alert(message);
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    loadFoods();
  }, []);

  return (
    <div className="w-full max-w-[1200px] mx-auto">
      <SimpleHeader
        title="Dieta"
        subtitle="Gerencie seus alimentos"
      />
      {loading ? (
        <p>Carregando...</p>
      ) : (
        <div className="grid gap-4 mt-6">
          {foods.map((food) => (
            <div
              key={food.id}
              className="card bg-base-100 shadow-sm"
            >
              <div className="card-body">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="card-title">
                    {food.name}
                  </h2>

                  <div className="flex gap-1">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => openEditModal(food)}
                    >
                      <PencilSimple size={18} />
                      Editar
                    </button>

                    <button
                      type="button"
                      className="btn btn-ghost btn-sm text-error"
                      disabled={deletingId === food.id}
                      onClick={() => handleDelete(food)}
                    >
                      <Trash size={18} />
                      {deletingId === food.id ? 'Excluindo...' : 'Excluir'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  <span>
                    🔥 {food.caloriesPer100g} kcal
                  </span>
                  <span>
                    🍞 {food.carbsPer100g} g
                  </span>
                  <span>
                    🍗 {food.proteinPer100g} g
                  </span>
                  <span>
                    🥑 {food.fatPer100g} g
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <button
        className="btn btn-primary btn-circle btn-lg fixed bottom-6 right-6 shadow-lg z-50"
        onClick={openCreateModal}
      >
        <Plus size={24} weight="bold" />
      </button>
      <AddFoodModal
        modalId={MODAL_ID}
        onCreated={loadFoods}
        food={editingFood}
      />
    </div>
  );
}
