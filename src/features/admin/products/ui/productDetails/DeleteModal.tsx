import { Trash2 } from "lucide-react"
import { ButtonAnim } from "../../../../shared/ui/ButtonAnim"

export const DeleteModal = ({
  productName,
  isDeleting,
  onCancel,
  onConfirm
}: {
  productName: string
  isDeleting: boolean
  onCancel: () => void
  onConfirm: () => void
}) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
      <div className="flex items-center justify-center w-16 h-16 bg-error/10 rounded-full mx-auto mb-4">
        <Trash2 className="w-8 h-8 text-error" />
      </div>
      <h3 className="text-xl font-bold text-neutral-900 text-center mb-2">
        ¿Eliminar producto?
      </h3>
      <p className="text-neutral-600 text-center mb-6">
        El producto "{productName}" será eliminado permanentemente. Esta acción no se puede deshacer.
      </p>
      <div className="flex gap-3">
        <ButtonAnim
          text="Cancelar"
          type="button"
          variant="outline"
          fullWidth
          onClick={onCancel}
          disabled={isDeleting}
        />
        <ButtonAnim
          text={isDeleting ? 'Eliminando...' : 'Eliminar'}
          type="button"
          variant="primary"
          fullWidth
          className="bg-error! hover:bg-error/90!"
          onClick={onConfirm}
          disabled={isDeleting}
        />
      </div>
    </div>
  </div>
)