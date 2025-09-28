import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

const Contact = () => {
  return (
    <section id="contacto" className="py-16 bg-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-yellow-400 mb-12 text-center">
            Contacto
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gray-900 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-yellow-400 mb-6">
                Solicitar Información
              </h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-white"
                    placeholder="Su nombre completo"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-white"
                    placeholder="su.email@ejemplo.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-white"
                    placeholder="+34 XXX XXX XXX"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Servicio de interés
                  </label>
                  <select className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-white">
                    <option value="">Seleccione un servicio</option>
                    <option value="supervision">Supervisión de negocios</option>
                    <option value="personal">Control de personal</option>
                    <option value="caja">Caja</option>
                    <option value="traslado">Traslado de bienes valiosos</option>
                    <option value="bouncer">Bouncer</option>
                    <option value="eventos">Organización de eventos</option>
                    <option value="emergencia">Planes de emergencia</option>
                    <option value="otros">Otros</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    rows="4"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent text-white"
                    placeholder="Describa sus necesidades o consulta..."
                  ></textarea>
                </div>
                
                <Button className="w-full bg-yellow-400 text-gray-900 hover:bg-yellow-300 py-3 text-lg">
                  Enviar Consulta
                </Button>
              </form>
            </div>
            
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-yellow-400 mb-6">
                  Información de Contacto
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-yellow-400 mt-1" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Teléfono</h4>
                      <p className="text-gray-300">+34 XXX XXX XXX</p>
                      <p className="text-gray-400 text-sm">Disponible 24/7 para emergencias</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-yellow-400 mt-1" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Email</h4>
                      <p className="text-gray-300">info@asforp.com</p>
                      <p className="text-gray-400 text-sm">Respuesta en 24 horas</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-yellow-400 mt-1" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Oficina</h4>
                      <p className="text-gray-300">Calle Principal, 123</p>
                      <p className="text-gray-300">28001 Madrid, España</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-yellow-400 mt-1" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Horario</h4>
                      <p className="text-gray-300">Lunes - Viernes: 9:00 - 18:00</p>
                      <p className="text-gray-300">Sábados: 10:00 - 14:00</p>
                      <p className="text-gray-400 text-sm">Servicios de emergencia 24/7</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-900 p-6 rounded-lg">
                <h4 className="text-xl font-semibold text-yellow-400 mb-4">
                  Persona Responsable
                </h4>
                <div className="space-y-2">
                  <p className="text-white font-medium">Director General</p>
                  <p className="text-gray-300">Juan Carlos Martínez</p>
                  <p className="text-gray-400 text-sm">
                    Más de 15 años de experiencia en seguridad y formación profesional
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

