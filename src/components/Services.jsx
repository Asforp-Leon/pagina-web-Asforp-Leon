import { Eye, Users, DollarSign, Truck, Calendar, UserCheck, Camera, AlertTriangle, Package } from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Supervisión de negocios",
      description: "Controlamos el negocio de manera pautada con el propósito de descubrir en el menor tiempo posible los problemas o alarmas."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Control de personal",
      description: "El personal es fundamental en una empresa y un miembro conflictivo, acomodado o sin escrúpulos supone un problema para todos. Contamos con personal experto, que puede controlar el correcto funcionamiento y descubrir el origen del mal."
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Caja",
      description: "Referencia clave son las ganancias diarias y en especial aquellas que son elevadas y tiene que ser transportadas a la entidad financiera. Le acompañamos y cuidamos de que el traslado se complete con total éxito."
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Traslado de bienes valiosos",
      description: "Tienen que trasladar sus pertenencias más valiosas, llevar mercancía de valor, distribuir productos valiosos. Nosotros le ayudamos."
    }
  ]

  const solutions = [
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Recursos Humanos",
      description: "La guía y supervisión del personal desde la necesidad de contratarlo (reclutamiento y selección) a tu formación y capacitación (coaching) para alinear a los profesionales durante la permanencia en la empresa."
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Organización de eventos",
      description: "Incluye el diseño, planificación y producción de conciertos, veladas, fiestas, torneos, u otro tipo de reuniones con diferentes y particulares finalidades."
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Chicas de imagen",
      description: "Protocolo, glamour, etiqueta, buenos modales y lo último en tendencias."
    },
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      title: "Planes de emergencia",
      description: "Diseño de planes de emergencia y medios para evitar que ocurran desgracias. Evaluación del riesgo, medios de protección, elaboración de planes de emergencia, divulgación, realización, formación y revisión."
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Equipamiento",
      description: "Disponemos de todo tipo de ropas, protecciones, material de trabajo para la realización de nuestros servicios."
    }
  ]

  return (
    <section id="servicios" className="py-16 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Services */}
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-yellow-400 mb-4 text-center">
              SERVICIOS
            </h2>
            <p className="text-xl text-center text-yellow-300 mb-12">
              seguridad, control y acompañamiento
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className="text-yellow-400 flex-shrink-0 mt-1">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-yellow-400 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h2 className="text-4xl font-bold text-yellow-400 mb-4 text-center">
              Sus soluciones
            </h2>
            <p className="text-lg text-center text-gray-400 mb-12">
              Organización de eventos, chicas de imagen, planes de emergencia, equipamiento.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutions.map((solution, index) => (
                <div key={index} className="bg-gray-800 p-6 rounded-lg hover:bg-gray-700 transition-colors">
                  <div className="text-yellow-400 mb-4">
                    {solution.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-yellow-400 mb-3">
                    {solution.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {solution.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bouncer Section */}
          <div className="mt-16 bg-gray-800 p-8 rounded-lg">
            <h2 className="text-3xl font-bold text-yellow-400 mb-4 text-center">
              Bouncer
            </h2>
            <p className="text-lg text-yellow-300 mb-6 text-center">
              un cliente concreto, un servicio concreto, un equipo concreto
            </p>
            <p className="text-gray-300 leading-relaxed text-center max-w-4xl mx-auto">
              Los Bouncer son el personal operativo más especializado, con una formación específica ampliada, capacitados 
              para llevar a cabo una serie de tareas concretas. Operan en función de las necesidades exigidas, con gran 
              autonomía y desarrollando sus funciones al más alto nivel. Se selecciona dentro del equipo aquel o aquellos 
              bouncer que mejor se adapten a las necesidades del cliente.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

