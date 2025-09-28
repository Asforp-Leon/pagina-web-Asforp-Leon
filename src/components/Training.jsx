import React, { useState, useEffect } from 'react'
import { ArrowLeft, Lock, Play, Download, Award, Clock, Users, Star } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

const Training = ({ onBack, user }) => {
  const [selectedCourse, setSelectedCourse] = useState(null)

  const courses = [
    {
      id: 1,
      title: "Fundamentos de Seguridad Privada",
      description: "Curso completo sobre los principios básicos de la seguridad privada y vigilancia.",
      duration: "8 horas",
      students: 245,
      rating: 4.8,
      level: "Básico",
      modules: [
        "Introducción a la seguridad privada",
        "Marco legal y normativo",
        "Técnicas de vigilancia",
        "Protocolos de emergencia",
        "Comunicación y atención al cliente"
      ],
      premium: false
    },
    {
      id: 2,
      title: "Técnicas Avanzadas de Protección Personal",
      description: "Formación especializada en protección de personas y análisis de riesgos.",
      duration: "12 horas",
      students: 156,
      rating: 4.9,
      level: "Avanzado",
      modules: [
        "Análisis de amenazas y riesgos",
        "Técnicas de protección cercana",
        "Planificación de rutas seguras",
        "Manejo de situaciones de crisis",
        "Coordinación con fuerzas de seguridad"
      ],
      premium: true
    },
    {
      id: 3,
      title: "Gestión de Eventos y Multitudes",
      description: "Especialización en seguridad para eventos masivos y control de multitudes.",
      duration: "10 horas",
      students: 189,
      rating: 4.7,
      level: "Intermedio",
      modules: [
        "Planificación de seguridad en eventos",
        "Control de accesos y perímetros",
        "Gestión de multitudes",
        "Coordinación de equipos",
        "Protocolos de evacuación"
      ],
      premium: true
    },
    {
      id: 4,
      title: "Seguridad Corporativa y Empresarial",
      description: "Formación integral en seguridad para entornos corporativos y empresariales.",
      duration: "15 horas",
      students: 134,
      rating: 4.9,
      level: "Avanzado",
      modules: [
        "Auditorías de seguridad",
        "Protección de información confidencial",
        "Seguridad física de instalaciones",
        "Investigación corporativa",
        "Gestión de crisis empresariales"
      ],
      premium: true
    },
    {
      id: 5,
      title: "Primeros Auxilios y Emergencias",
      description: "Curso esencial de primeros auxilios y manejo de situaciones de emergencia.",
      duration: "6 horas",
      students: 312,
      rating: 4.6,
      level: "Básico",
      modules: [
        "Evaluación inicial del paciente",
        "RCP y desfibrilación",
        "Tratamiento de heridas y traumatismos",
        "Manejo de emergencias médicas",
        "Protocolos de evacuación médica"
      ],
      premium: false
    },
    {
      id: 6,
      title: "Tecnología y Sistemas de Seguridad",
      description: "Formación en sistemas tecnológicos aplicados a la seguridad moderna.",
      duration: "14 horas",
      students: 98,
      rating: 4.8,
      level: "Avanzado",
      modules: [
        "Sistemas de videovigilancia CCTV",
        "Control de accesos biométrico",
        "Alarmas y sensores de seguridad",
        "Integración de sistemas",
        "Ciberseguridad básica"
      ],
      premium: true
    }
  ]

  const CourseCard = ({ course }) => {
    const canAccess = !course.premium || user?.is_premium
    
    return (
      <div className="bg-gray-700 rounded-lg p-6 hover:bg-gray-600 transition-colors">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <h3 className="text-lg font-semibold text-white mr-2">{course.title}</h3>
              {course.premium && (
                <div className="bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-bold">
                  PREMIUM
                </div>
              )}
            </div>
            <p className="text-gray-300 text-sm mb-3">{course.description}</p>
          </div>
        </div>

        <div className="flex items-center text-sm text-gray-400 mb-4 space-x-4">
          <div className="flex items-center">
            <Clock size={16} className="mr-1" />
            {course.duration}
          </div>
          <div className="flex items-center">
            <Users size={16} className="mr-1" />
            {course.students} estudiantes
          </div>
          <div className="flex items-center">
            <Star size={16} className="mr-1 text-yellow-400" />
            {course.rating}
          </div>
          <div className={`px-2 py-1 rounded text-xs ${
            course.level === 'Básico' ? 'bg-green-900 text-green-300' :
            course.level === 'Intermedio' ? 'bg-yellow-900 text-yellow-300' :
            'bg-red-900 text-red-300'
          }`}>
            {course.level}
          </div>
        </div>

        {canAccess ? (
          <Button
            onClick={() => setSelectedCourse(course)}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold"
          >
            <Play size={16} className="mr-2" />
            Acceder al Curso
          </Button>
        ) : (
          <div className="text-center">
            <div className="flex items-center justify-center text-gray-400 mb-2">
              <Lock size={16} className="mr-2" />
              Contenido Premium
            </div>
            <Button
              onClick={() => window.location.href = '#premium'}
              variant="outline"
              className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-gray-900"
            >
              Actualizar a Premium
            </Button>
          </div>
        )}
      </div>
    )
  }

  const CourseDetail = ({ course }) => {
    return (
      <div className="bg-gray-700 rounded-lg p-6">
        <div className="flex items-center mb-6">
          <button
            onClick={() => setSelectedCourse(null)}
            className="text-yellow-400 hover:text-yellow-300 mr-4"
          >
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-2xl font-bold text-white">{course.title}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Descripción del Curso</h3>
              <p className="text-gray-300 mb-4">{course.description}</p>
              
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <div className="flex items-center">
                  <Clock size={16} className="mr-1" />
                  Duración: {course.duration}
                </div>
                <div className="flex items-center">
                  <Users size={16} className="mr-1" />
                  {course.students} estudiantes
                </div>
                <div className="flex items-center">
                  <Star size={16} className="mr-1 text-yellow-400" />
                  {course.rating}/5.0
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Módulos del Curso</h3>
              <div className="space-y-3">
                {course.modules.map((module, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-700 rounded-lg">
                    <div className="bg-yellow-400 text-gray-900 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">
                      {index + 1}
                    </div>
                    <span className="text-gray-300">{module}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Acciones</h3>
              <div className="space-y-3">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <Play size={16} className="mr-2" />
                  Comenzar Curso
                </Button>
                <Button variant="outline" className="w-full border-gray-500 text-gray-300 hover:bg-gray-600">
                  <Download size={16} className="mr-2" />
                  Descargar Material
                </Button>
                <Button variant="outline" className="w-full border-gray-500 text-gray-300 hover:bg-gray-600">
                  <Award size={16} className="mr-2" />
                  Ver Certificado
                </Button>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-yellow-400 mb-4">Instructor</h3>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Users size={24} className="text-gray-400" />
                </div>
                <h4 className="font-semibold text-white">Juan Carlos Martínez</h4>
                <p className="text-sm text-gray-400">Director General ASFORP</p>
                <p className="text-xs text-gray-500 mt-2">
                  Más de 15 años de experiencia en seguridad y formación profesional
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!user?.is_verified) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gray-800 rounded-lg shadow-xl p-8">
            <div className="flex items-center mb-6">
              <button
                onClick={onBack}
                className="text-yellow-400 hover:text-yellow-300 mr-4"
              >
                <ArrowLeft size={24} />
              </button>
              <h1 className="text-2xl font-bold text-yellow-400">Formación Profesional</h1>
            </div>
            
            <Lock size={64} className="text-gray-500 mx-auto mb-4" />
            <h2 className="text-xl text-white mb-4">Verifica tu cuenta</h2>
            <p className="text-gray-300 mb-6">
              Debes verificar tu cuenta de email antes de acceder al contenido de formación.
            </p>
            <Button 
              onClick={onBack}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold"
            >
              Volver al Inicio
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-800 rounded-lg shadow-xl p-8">
          {!selectedCourse ? (
            <>
              <div className="flex items-center mb-8">
                <button
                  onClick={onBack}
                  className="text-yellow-400 hover:text-yellow-300 mr-4"
                >
                  <ArrowLeft size={24} />
                </button>
                <h1 className="text-2xl font-bold text-yellow-400">Formación Profesional</h1>
              </div>

              {!user?.is_premium && (
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 rounded-lg p-6 mb-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold mb-2">¡Actualiza a Premium!</h2>
                      <p className="text-sm opacity-80">
                        Accede a todos los cursos avanzados y contenido exclusivo
                      </p>
                    </div>
                    <Button 
                      onClick={() => window.location.href = '#premium'}
                      className="bg-gray-900 hover:bg-gray-800 text-yellow-400 font-semibold"
                    >
                      Actualizar Ahora
                    </Button>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-white mb-2">Cursos Disponibles</h2>
                <p className="text-gray-400">
                  Desarrolla tus habilidades profesionales con nuestros cursos especializados
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {courses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </>
          ) : (
            <CourseDetail course={selectedCourse} />
          )}
        </div>
      </div>
    </div>
  )
}

export default Training

