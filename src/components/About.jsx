const About = () => {
  return (
    <section id="inicio" className="py-16 bg-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-yellow-400 mb-12 text-center">
            Acerca de ASFORP
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-gray-300">
                En 2009, profesionales de diversos sectores unieron fuerzas para crear un servicio de calidad 
                para mejorar la oferta de nuestros clientes. Entonces fundamos ASFORP.
              </p>
              
              <p className="text-lg leading-relaxed text-gray-300">
                Conocemos en profundidad nuestro sector. Las necesidades de nuestros clientes. Las ventajas de 
                poder ofrecer los mejores profesionales, con experiencia y reciclaje.
              </p>
              
              <p className="text-lg leading-relaxed text-gray-300">
                Conocemos la variedad de servicios que se nos demandan y que nosotros sabemos cubrir, incluso la 
                posibilidad de asesorar en mejoras y necesidades.
              </p>
              
              <div className="bg-gray-700 p-6 rounded-lg border-l-4 border-yellow-400">
                <p className="text-lg italic text-yellow-200">
                  "ASFORP nos dotamos de estatutos, de una Junta Directiva y de unas estrategias de comunicación y 
                  de formación interna. Todos los asociados compartimos el interés principal de ofrecer el mejor servicio y conocemos el mejor método para lograrlo: profesionalidad y mejora."
                </p>
              </div>
              
              <p className="text-lg leading-relaxed text-gray-300">
                Nos hemos unido para ofrecer servicios a nuestros clientes. Con la seriedad en la administración, 
                en los recursos humanos, en los seguros y en la formación.
              </p>
            </div>
            
            <div className="bg-gray-700 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-yellow-400 mb-6">Nuestros Valores</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-3 text-xl">•</span>
                  <span className="text-gray-300">Profesionalidad en cada servicio</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-3 text-xl">•</span>
                  <span className="text-gray-300">Formación continua y especializada</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-3 text-xl">•</span>
                  <span className="text-gray-300">Seriedad en la administración</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-3 text-xl">•</span>
                  <span className="text-gray-300">Compromiso con la mejora continua</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-400 mr-3 text-xl">•</span>
                  <span className="text-gray-300">Experiencia y reciclaje profesional</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

