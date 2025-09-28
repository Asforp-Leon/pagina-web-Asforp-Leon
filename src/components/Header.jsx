import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Menu, X, User, LogOut, Crown, GraduationCap } from 'lucide-react'

const Header = ({ user, onLogin, onRegister, onLogout, onViewChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-gray-900 text-yellow-400 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="text-2xl font-bold">
            ASFORP
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            <a href="#inicio" className="hover:text-yellow-300 transition-colors">
              Inicio
            </a>
            <a href="#servicios" className="hover:text-yellow-300 transition-colors">
              Servicios
            </a>
            <a href="#contacto" className="hover:text-yellow-300 transition-colors">
              Contacto
            </a>
            {user && (
              <button
                onClick={() => onViewChange('training')}
                className="hover:text-yellow-300 transition-colors flex items-center"
              >
                <GraduationCap size={16} className="mr-1" />
                Formación
              </button>
            )}
          </nav>

          {/* Auth Section */}
          <div className="hidden md:flex items-center space-x-2">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 text-sm">
                  <User size={16} />
                  <span className="text-white">{user.full_name}</span>
                  {user.is_premium && (
                    <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-semibold flex items-center">
                      <Crown size={12} className="mr-1" />
                      PREMIUM
                    </span>
                  )}
                  {!user.is_verified && (
                    <span className="bg-red-600 text-white px-2 py-1 rounded text-xs">
                      No verificado
                    </span>
                  )}
                </div>
                
                {!user.is_premium && (
                  <Button
                    onClick={() => onViewChange('premium')}
                    size="sm"
                    className="bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                  >
                    <Crown size={14} className="mr-1" />
                    Premium
                  </Button>
                )}
                
                <Button
                  onClick={onLogout}
                  variant="outline"
                  size="sm"
                  className="text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-gray-900"
                >
                  <LogOut size={16} className="mr-1" />
                  Salir
                </Button>
              </div>
            ) : (
              <>
                <Button
                  onClick={onLogin}
                  variant="outline"
                  className="text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-gray-900"
                >
                  Iniciar Sesión
                </Button>
                <Button
                  onClick={onRegister}
                  className="bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                >
                  Registrarse
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-700 pt-4">
            <div className="flex flex-col space-y-3">
              <a href="#inicio" className="hover:text-yellow-300 transition-colors">
                Inicio
              </a>
              <a href="#servicios" className="hover:text-yellow-300 transition-colors">
                Servicios
              </a>
              <a href="#contacto" className="hover:text-yellow-300 transition-colors">
                Contacto
              </a>
              {user && (
                <button
                  onClick={() => {
                    onViewChange('training')
                    setIsMenuOpen(false)
                  }}
                  className="text-left hover:text-yellow-300 transition-colors flex items-center"
                >
                  <GraduationCap size={16} className="mr-2" />
                  Formación
                </button>
              )}
              
              <div className="pt-3 border-t border-gray-700">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-sm">
                      <User size={16} />
                      <span className="text-white">{user.full_name}</span>
                      {user.is_premium && (
                        <span className="bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-semibold flex items-center">
                          <Crown size={12} className="mr-1" />
                          PREMIUM
                        </span>
                      )}
                    </div>
                    {!user.is_verified && (
                      <div className="bg-red-900 border border-red-700 rounded p-2">
                        <p className="text-red-200 text-xs">
                          Tu cuenta no está verificada. Revisa tu email.
                        </p>
                      </div>
                    )}
                    
                    {!user.is_premium && (
                      <Button
                        onClick={() => {
                          onViewChange('premium')
                          setIsMenuOpen(false)
                        }}
                        className="w-full bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                      >
                        <Crown size={16} className="mr-2" />
                        Actualizar a Premium
                      </Button>
                    )}
                    
                    <Button
                      onClick={onLogout}
                      variant="outline"
                      className="w-full text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-gray-900"
                    >
                      <LogOut size={16} className="mr-2" />
                      Cerrar Sesión
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <Button
                      onClick={onLogin}
                      variant="outline"
                      className="text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-gray-900"
                    >
                      Iniciar Sesión
                    </Button>
                    <Button
                      onClick={onRegister}
                      className="bg-yellow-400 text-gray-900 hover:bg-yellow-300"
                    >
                      Registrarse
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header

