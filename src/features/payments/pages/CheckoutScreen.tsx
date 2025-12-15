import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  CheckCircle2
} from 'lucide-react'
import { useCheckout } from '../hooks/useCheckout'
import { DeliveryOptions } from '../components/DeliveryOptions'
import { ContactInfo } from '../components/ContactInfo'
import { AddressForm } from '../components/AddressForm'
import { PaymentMethods } from '../components/PaymentMethods'
import { OrderSummary } from '../components/OrderSummary'

export const CheckoutScreen = () => {
  const {
    step,
    setStep,
    selectedPayment,
    setSelectedPayment,
    deliveryType,
    setDeliveryType,
    orderData,
    estimatedTime,
    handleContinue,
    register,
    errors
  } = useCheckout()

  return (
    <div className="min-h-screen bg-background-secondary pt-24 pb-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          to="/cart"
          className="inline-flex items-center space-x-2 text-neutral-600 hover:text-primary-600 transition-colors group mb-4"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Volver al carrito</span>
        </Link>
        <h1 className="text-3xl font-bold text-neutral-900">Finalizar Pedido</h1>

        {/* Progress bar */}
        <div className="flex items-center mt-6 max-w-md">
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'delivery' ? 'bg-primary-600 text-white' : 'bg-success text-white'
              }`}>
              {step === 'payment' ? <CheckCircle2 className="w-6 h-6" /> : '1'}
            </div>
            <span className="ml-3 font-semibold text-neutral-900">Entrega</span>
          </div>
          <div className={`flex-1 h-1 mx-4 ${step === 'payment' ? 'bg-primary-600' : 'bg-neutral-300'}`} />
          <div className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step === 'payment' ? 'bg-primary-600 text-white' : 'bg-neutral-300 text-neutral-600'
              }`}>
              2
            </div>
            <span className={`ml-3 font-semibold ${step === 'payment' ? 'text-neutral-900' : 'text-neutral-500'}`}>
              Pago
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Columna principal */}
          <div className="lg:col-span-2">
            {step === 'delivery' ? (
              <div className="space-y-6">
                {/* Tipo de entrega */}
                <DeliveryOptions
                  deliveryType={deliveryType}
                  setDeliveryType={setDeliveryType}
                  estimatedTime={estimatedTime}
                />

                {/* Información del cliente */}
                <ContactInfo register={register} errors={errors} />

                {/* Dirección de entrega */}
                {deliveryType === 'delivery' && (
                  <AddressForm register={register} errors={errors} />
                )}
              </div>
            ) : (
              /* Métodos de pago */
              <PaymentMethods
                selectedPayment={selectedPayment}
                setSelectedPayment={setSelectedPayment}
              />
            )}
          </div>

          {/* Resumen del pedido */}
          <div className="lg:col-span-1">
            <OrderSummary
              orderData={orderData}
              step={step}
              selectedPayment={selectedPayment}
              handleContinue={handleContinue}
              setStep={setStep}

              estimatedTime={estimatedTime}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
