import { useLocation, useNavigate } from 'react-router-dom';
import { ButtonAnim } from '../../shared/ui/ButtonAnim';
import { CheckCircle } from 'lucide-react';

export const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-neutral-100">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>

        <h1 className="text-3xl font-bold text-neutral-900 mb-2">
          ¡Pedido Confirmado!
        </h1>

        <p className="text-neutral-600 mb-6">
          Tu pedido ha sido procesado correctamente.
        </p>

        {orderId && (
          <div className="bg-neutral-50 rounded-lg p-4 mb-8">
            <p className="text-sm text-neutral-500 mb-1">ID del Pedido</p>
            <p className="font-mono text-lg font-bold text-primary-600 select-all">
              {orderId}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <ButtonAnim
            onClick={() => navigate('/menu')}
            className="w-full"
            text='Volver al Menu'
          />

          <ButtonAnim
            variant="outline"
            onClick={() => navigate('/')}
            className="w-full"
            text='Ir al inicio'
          />
        </div>
      </div>
    </div>
  );
};
