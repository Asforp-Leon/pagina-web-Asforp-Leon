import { Button } from '@/components/ui/button.jsx'
import { Shield, Users, Award } from 'lucide-react'

const Hero = () => {
  return (
    <section className="bg-gray-900 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-6">
            ASFORP
          </h1>
          <h2 className="text-2xl md:text-3xl mb-8 text-gray-300">
            Asesoría y Formación Profesional
          </h2>
          <p className="text-xl mb-12 text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Le proponemos la posibilidad de dar solución a la preocupación de salvaguardar el bienestar de su familia, 
            su empresa y de sus propiedades, con un servicio discrecional, mediante el cuidado y mantenimiento integral de la seguridad.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 text-lg px-8 py-3">
              Conocer Servicios
            </Button>
            <Button size="lg" variant="outline" className="text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-gray-900 text-lg px-8 py-3">
              Contactar Ahora
            </Button>
          </div>

          {/* Features Icons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <Shield className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Seguridad Integral</h3>
              <p className="text-gray-400">Protección completa para su familia y empresa</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Personal Especializado</h3>
              <p className="text-gray-400">Profesionales con formación específica ampliada</p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Calidad Garantizada</h3>
              <p className="text-gray-400">Compromiso con la excelencia y profesionalidad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

