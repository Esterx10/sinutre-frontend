import { useEffect, useState } from 'react';
import { createFood, updateFood } from '@/services/foodService';
import type { Food } from '@/types/food';

interface AddFoodModalProps {
  modalId: string;
  onCreated: () => Promise<void> | void;
  food?: Food | null;
}

export function AddFoodModal({
  modalId,
  onCreated,
  food = null,
}: AddFoodModalProps) {
  const isEditing = food !== null;

  const [name, setName] = useState('');

  const [caloriesPer100g, setCaloriesPer100g] =
    useState('');

  const [carbsPer100g, setCarbsPer100g] =
    useState('');

  const [proteinPer100g, setProteinPer100g] =
    useState('');

  const [fatPer100g, setFatPer100g] =
    useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Preenche o formulário quando abrir em modo de edição
  useEffect(() => {
    if (food) {
      setName(food.name);
      setCaloriesPer100g(String(food.caloriesPer100g));
      setCarbsPer100g(String(food.carbsPer100g));
      setProteinPer100g(String(food.proteinPer100g));
      setFatPer100g(String(food.fatPer100g));
    } else {
      setName('');
      setCaloriesPer100g('');
      setCarbsPer100g('');
      setProteinPer100g('');
      setFatPer100g('');
    }
    setError(null);
  }, [food]);

  function validate(): string | null {
    if (!name.trim()) {
      return 'Informe o nome do alimento.';
    }

    const numericFields: Record<string, string> = {
      'Calorias por 100g': caloriesPer100g,
      'Carboidratos por 100g': carbsPer100g,
      'Proteínas por 100g': proteinPer100g,
      'Gorduras por 100g': fatPer100g,
    };

    for (const [label, value] of Object.entries(numericFields)) {
      if (value.trim() === '') {
        return `Informe o valor de "${label}".`;
      }

      const numeric = Number(value);

      if (Number.isNaN(numeric) || numeric < 0) {
        return `"${label}" deve ser um número maior ou igual a zero.`;
      }
    }

    return null;
  }

  async function handleSave() {
    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const payload = {
        name,
        caloriesPer100g: Number(caloriesPer100g),
        carbsPer100g: Number(carbsPer100g),
        proteinPer100g: Number(proteinPer100g),
        fatPer100g: Number(fatPer100g),
      };

      if (isEditing && food) {
        await updateFood(food.id, payload);
      } else {
        await createFood(payload);
      }

      setName('');
      setCaloriesPer100g('');
      setCarbsPer100g('');
      setProteinPer100g('');
      setFatPer100g('');

      await onCreated();

      (
        document.getElementById(
          modalId,
        ) as HTMLDialogElement
      )?.close();
    } catch (err) {
      const apiMessage =
        (err as { response?: { data?: { error?: string } } })?.response?.data
          ?.error;

      setError(
        apiMessage ??
          'Não foi possível salvar o alimento. Tente novamente.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <dialog id={modalId} className="modal">
      <div className="modal-box">
        <h3 className="font-bold text-lg">
          {isEditing ? 'Editar alimento' : 'Novo alimento'}
        </h3>

        <div className="space-y-3 mt-4">
          {error && (
            <div className="alert alert-error text-sm py-2">
              <span>{error}</span>
            </div>
          )}

          <input
            className="input input-bordered w-full"
            placeholder="Nome"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="number"
            className="input input-bordered w-full"
            placeholder="Calorias por 100g"
            value={caloriesPer100g}
            onChange={(e) =>
              setCaloriesPer100g(e.target.value)
            }
          />

          <input
            type="number"
            className="input input-bordered w-full"
            placeholder="Carboidratos por 100g"
            value={carbsPer100g}
            onChange={(e) =>
              setCarbsPer100g(e.target.value)
            }
          />

          <input
            type="number"
            className="input input-bordered w-full"
            placeholder="Proteínas por 100g"
            value={proteinPer100g}
            onChange={(e) =>
              setProteinPer100g(e.target.value)
            }
          />

          <input
            type="number"
            className="input input-bordered w-full"
            placeholder="Gorduras por 100g"
            value={fatPer100g}
            onChange={(e) =>
              setFatPer100g(e.target.value)
            }
          />
        </div>

        <div className="modal-action">
          <form method="dialog">
            <button className="btn">
              Cancelar
            </button>
          </form>

          <button
            className="btn btn-primary"
            disabled={loading}
            onClick={handleSave}
          >
            {loading
              ? 'Salvando...'
              : isEditing
                ? 'Salvar alterações'
                : 'Salvar'}
          </button>
        </div>
      </div>
    </dialog>
  );
}
