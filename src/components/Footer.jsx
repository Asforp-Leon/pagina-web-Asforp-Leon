import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-700">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                ASFORP
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Asesoría y Formación Profesional especializada en seguridad, control y acompañamiento. 
                Comprometidos con la excelencia y la profesionalidad desde 2009.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-yellow-400" />
                  <span className="text-gray-300">+34 XXX XXX XXX</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-yellow-400" />
                  <span className="text-gray-300">info@asforp.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4 text-yellow-400" />
                  <span className="text-gray-300">Madrid, España</span>
                </div>
              </div>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold text-yellow-400 mb-4">
                Servicios
              </h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#servicios" className="hover:text-yellow-400 transition-colors">Supervisión de negocios</a></li>
                <li><a href="#servicios" className="hover:text-yellow-400 transition-colors">Control de personal</a></li>
                <li><a href="#servicios" className="hover:text-yellow-400 transition-colors">Traslado de valores</a></li>
                <li><a href="#servicios" className="hover:text-yellow-400 transition-colors">Bouncer</a></li>
                <li><a href="#servicios" className="hover:text-yellow-400 transition-colors">Organización de eventos</a></li>
                <li><a href="#servicios" className="hover:text-yellow-400 transition-colors">Planes de emergencia</a></li>
              </ul>
            </div>
            
            {/* Links */}
            <div>
              <h4 className="text-lg font-semibold text-yellow-400 mb-4">
                Enlaces
              </h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#inicio" className="hover:text-yellow-400 transition-colors">Inicio</a></li>
                <li><a href="#servicios" className="hover:text-yellow-400 transition-colors">Servicios</a></li>
                <li><a href="#contacto" className="hover:text-yellow-400 transition-colors">Contacto</a></li>
                <li><a href="#formacion" className="hover:text-yellow-400 transition-colors">Formación</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Política de Privacidad</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition-colors">Términos de Servicio</a></li>
              </ul>
            </div>
          </div>
          
          {/* Social Media & Copyright */}
          <div className="border-t border-gray-700 mt-8 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex space-x-4 mb-4 md:mb-0">
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
              <div className="text-gray-400 text-sm text-center md:text-right">
                <p>&copy; 2024 ASFORP - Asesoría y Formación Profesional. Todos los derechos reservados.</p>
                <p className="mt-1">CIF: B-XXXXXXXX | Registro Mercantil de Madrid</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

