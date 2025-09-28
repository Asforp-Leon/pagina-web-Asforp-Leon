import React, { useState } from 'react'
import { ArrowLeft, Crown, Check, CreditCard, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

const Premium = ({ onBack, user }) => {
  const [loading, setLoading] = useState(false)
  const [paymentReference, setPaymentReference] = useState('')
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')
  const [showBizumInstructions, setShowBizumInstructions] = useState(false)

  const handleUpgrade = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    setSuccess('')

    if (!paymentReference.trim()) {
      setErrors({ payment: 'La referencia de pago es requerida' })
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/upgrade-premium', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          payment_reference: paymentReference
        })
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess('¡Upgrade a premium exitoso! Ya tienes acceso a todo el contenido de formación.')
        setPaymentReference('')
        // Recargar la página después de 3 segundos para actualizar el estado del usuario
        setTimeout(() => {
          window.location.reload()
        }, 3000)
      } else {
        setErrors({ general: data.error })
      }
    } catch (error) {
      setErrors({ general: 'Error de conexión. Inténtalo de nuevo.' })
    } finally {
      setLoading(false)
    }
  }

  const premiumFeatures = [
    'Acceso completo a todos los cursos de formación',
    'Material exclusivo y recursos descargables',
    'Certificados de finalización oficiales',
    'Soporte prioritario 24/7',
    'Actualizaciones de contenido sin costo adicional',
    'Acceso a webinars exclusivos',
    'Consultas personalizadas con expertos',
    'Biblioteca de casos de estudio reales'
  ]

  if (user?.is_premium) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-gray-800 rounded-lg shadow-xl p-8">
            <div className="flex items-center mb-6">
              <button
                onClick={onBack}
                className="text-yellow-400 hover:text-yellow-300 mr-4"
              >
                <ArrowLeft size={24} />
              </button>
              <div className="flex items-center">
                <Crown className="text-yellow-400 mr-2" size={28} />
                <h1 className="text-2xl font-bold text-yellow-400">ASFORP Premium</h1>
              </div>
            </div>

            <div className="text-center py-8">
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-full inline-block font-bold text-lg mb-4">
                ✨ USUARIO PREMIUM ACTIVO ✨
              </div>
              
              <h2 className="text-xl text-white mb-4">¡Felicidades {user.full_name}!</h2>
              <p className="text-gray-300 mb-6">
                Ya tienes acceso completo a todo nuestro contenido premium de formación profesional.
              </p>

              <div className="bg-gray-700 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-yellow-400 mb-4">Tu membresía incluye:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                  {premiumFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="text-green-400 mr-2 mt-1 flex-shrink-0" size={16} />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={onBack}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-8 py-3"
              >
                Acceder a Formación
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800 rounded-lg shadow-xl p-8">
          <div className="flex items-center mb-8">
            <button
              onClick={onBack}
              className="text-yellow-400 hover:text-yellow-300 mr-4"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex items-center">
              <Crown className="text-yellow-400 mr-2" size={28} />
              <h1 className="text-2xl font-bold text-yellow-400">Actualizar a Premium</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Información del plan premium */}
            <div>
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-gray-900 rounded-lg p-6 mb-6">
                <div className="text-center">
                  <Crown size={48} className="mx-auto mb-4" />
                  <h2 className="text-2xl font-bold mb-2">ASFORP Premium</h2>
                  <div className="text-3xl font-bold mb-2">29,99€</div>
                  <div className="text-sm opacity-80">Acceso anual completo</div>
                </div>
              </div>

              <div className="bg-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-yellow-400 mb-4">¿Qué incluye Premium?</h3>
                <div className="space-y-3">
                  {premiumFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <Check className="text-green-400 mr-3 mt-1 flex-shrink-0" size={16} />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Formulario de pago */}
            <div>
              <div className="bg-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Smartphone className="mr-2" size={20} />
                  Pago con Bizum
                </h3>

                {!showBizumInstructions ? (
                  <div className="text-center">
                    <p className="text-gray-300 mb-6">
                      Realiza el pago de forma segura y rápida con Bizum
                    </p>
                    <Button
                      onClick={() => setShowBizumInstructions(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 w-full"
                    >
                      <CreditCard className="mr-2" size={20} />
                      Pagar con Bizum
                    </Button>
                  </div>
                ) : (
                  <div>
                    <div className="bg-blue-900 border border-blue-700 rounded-lg p-4 mb-6">
                      <h4 className="font-semibold text-blue-300 mb-3">Instrucciones de pago:</h4>
                      <ol className="text-sm text-blue-200 space-y-2">
                        <li>1. Abre tu app de Bizum</li>
                        <li>2. Envía <strong>29,99€</strong> al número: <strong>666 123 456</strong></li>
                        <li>3. En el concepto escribe: <strong>ASFORP-{user?.username || 'PREMIUM'}</strong></li>
                        <li>4. Copia la referencia de la transacción y pégala abajo</li>
                      </ol>
                    </div>

                    <form onSubmit={handleUpgrade} className="space-y-4">
                      {errors.general && (
                        <div className="bg-red-900 border border-red-700 text-red-300 px-4 py-3 rounded">
                          {errors.general}
                        </div>
                      )}

                      {success && (
                        <div className="bg-green-900 border border-green-700 text-green-300 px-4 py-3 rounded">
                          {success}
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Referencia de la transacción Bizum *
                        </label>
                        <input
                          type="text"
                          value={paymentReference}
                          onChange={(e) => setPaymentReference(e.target.value)}
                          placeholder="Ej: BZ240928123456789"
                          className="w-full px-3 py-2 bg-gray-600 border border-gray-500 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                          disabled={loading}
                        />
                        {errors.payment && (
                          <p className="text-red-400 text-sm mt-1">{errors.payment}</p>
                        )}
                      </div>

                      <div className="flex space-x-3">
                        <Button
                          type="button"
                          onClick={() => setShowBizumInstructions(false)}
                          variant="outline"
                          className="flex-1 border-gray-500 text-gray-300 hover:bg-gray-600"
                          disabled={loading}
                        >
                          Volver
                        </Button>
                        <Button
                          type="submit"
                          className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold"
                          disabled={loading}
                        >
                          {loading ? 'Procesando...' : 'Confirmar Pago'}
                        </Button>
                      </div>
                    </form>

                    <div className="mt-4 text-xs text-gray-400 text-center">
                      <p>Al confirmar el pago, aceptas nuestros términos y condiciones.</p>
                      <p>El acceso premium se activará inmediatamente tras la verificación.</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 bg-gray-700 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-400 mb-2">¿Necesitas ayuda?</h4>
                <p className="text-sm text-gray-300 mb-2">
                  Si tienes problemas con el pago o necesitas asistencia, contáctanos:
                </p>
                <div className="text-sm text-gray-400">
                  <p>📧 soporte@asforp.com</p>
                  <p>📞 +34 XXX XXX XXX</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Premium

