import { Link } from "react-router-dom";
import { ButtonAnim } from "../../../../shared/ui/ButtonAnim";
import { ChevronLeft } from "lucide-react";

export const ProductHeader = ({ id, isDeleting, onDelete }: { id: string | undefined; isDeleting: boolean; onDelete: () => void }) => (
  <div className="bg-linear-to-r from-primary-600 to-primary-800 pb-32">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
      <Link
        to="/products"
        className="inline-flex items-center space-x-2 text-white/90 hover:text-white transition-colors group mb-6"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Volver a Productos</span>
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Detalle del Producto</h1>
          <p className="text-primary-100 mt-1">Información completa y estadísticas</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to={`/product/${id}/edit`}>
            <ButtonAnim
              text="Editar"
              type="button"
              variant="secondary"
            />
          </Link>
          <ButtonAnim
            text="Eliminar"
            type="button"
            variant="outline"
            className="bg-white/10! text-white! border-white/20! hover:bg-white/20!"
            onClick={onDelete}
            disabled={isDeleting}
          />
        </div>
      </div>
    </div>
  </div>
)