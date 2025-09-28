import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Register from './components/Register.jsx'
import Login from './components/Login.jsx'
import Premium from './components/Premium.jsx'
import Training from './components/Training.jsx'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Verificar si hay una sesión activa al cargar la app
  useEffect(() => {
    checkSession()
  }, [])

  const checkSession = async () => {
    try {
      const response = await fetch('/api/profile', {
        credentials: 'include'
      })
      
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      }
    } catch (error) {
      console.log('No hay sesión activa')
    } finally {
      setLoading(false)
    }
  }

  const handleLoginSuccess = (userData) => {
    setUser(userData)
    setCurrentView('home')
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', {
        method: 'POST',
        credentials: 'include'
      })
      setUser(null)
      setCurrentView('home')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

  const handleViewChange = (view) => {
    setCurrentView(view)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-yellow-400 text-xl">Cargando...</div>
      </div>
    )
  }

  if (currentView === 'register') {
    return (
      <Register
        onBack={() => setCurrentView('home')}
        onSwitchToLogin={() => setCurrentView('login')}
      />
    )
  }

  if (currentView === 'login') {
    return (
      <Login
        onBack={() => setCurrentView('home')}
        onSwitchToRegister={() => setCurrentView('register')}
        onLoginSuccess={handleLoginSuccess}
      />
    )
  }

  if (currentView === 'premium') {
    return (
      <Premium 
        onBack={() => setCurrentView('home')}
        user={user}
      />
    )
  }

  if (currentView === 'training') {
    return (
      <Training 
        onBack={() => setCurrentView('home')}
        user={user}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <Header 
        user={user}
        onLogin={() => setCurrentView('login')}
        onRegister={() => setCurrentView('register')}
        onLogout={handleLogout}
        onViewChange={handleViewChange}
      />
      <Hero />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

