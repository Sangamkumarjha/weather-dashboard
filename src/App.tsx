import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { useContext, useState, useEffect, useRef } from 'react'
import { ThemeContext } from './context/ThemeContext'
import { UnitContext } from './context/UnitContext'
import CurrentWeatherPage from './pages/CurrentWeatherPage'
import HistoricalPage from './pages/HistoricalPage'
import { Sun, Moon, Thermometer, Wind, Menu, X } from 'lucide-react'

export default function App() {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { unit, toggleUnit } = useContext(UnitContext)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false)
      }
    }
    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-(--bg-primary) flex flex-col">
        
        {/* ═══════════ NAVBAR (FIXED) ═══════════ */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-(--bg-card)/95 backdrop-blur-xl border-b border-(--border-default)">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              
              {/* Logo */}
              <NavLink to="/" className="flex items-center gap-2.5 group" onClick={closeMobileMenu}>
                <div className="relative w-9 h-9 rounded-xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
                  <Wind size={17} className="text-white" strokeWidth={2.5} />
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-(--bg-card) pulse-dot" />
                </div>
                <span className="font-bold text-(--text-primary) tracking-tight text-lg">
                  Weather Dashboard
                </span>
              </NavLink>

              {/* Desktop Nav */}
              <div className="hidden sm:flex items-center gap-1 bg-(--bg-secondary) rounded-xl p-1">
                <NavLink 
                  to="/" 
                  end 
                  className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}
                >
                  Current
                </NavLink>
                <NavLink 
                  to="/historical" 
                  className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}
                >
                  Historical
                </NavLink>
              </div>

              {/* Desktop Controls */}
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={toggleUnit}
                  className="btn btn-secondary"
                >
                  <Thermometer size={14} />
                  <span>°{unit === 'celsius' ? 'C' : 'F'}</span>
                </button>
                <button
                  onClick={toggleTheme}
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-(--bg-secondary) text-(--text-secondary) hover:bg-(--bg-tertiary) active:scale-90 transition-all cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <Sun size={17} className="text-amber-500" />
                  ) : (
                    <Moon size={17} className="text-indigo-600" />
                  )}
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sm:hidden w-10 h-10 rounded-xl flex items-center justify-center bg-(--bg-secondary) text-(--text-secondary) hover:bg-(--bg-tertiary) active:scale-90 transition-all cursor-pointer"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Overlay */}
          {mobileMenuOpen && (
            <div 
              className="fixed inset-0 top-16 z-40 bg-black/20 dark:bg-black/40 backdrop-blur-sm sm:hidden fade-in"
              onClick={closeMobileMenu}
            />
          )}

          {/* Mobile Menu */}
          <div
            ref={mobileMenuRef}
            className={`
              fixed top-16 left-0 right-0 z-50 sm:hidden
              bg-(--bg-card) border-b border-(--border-default) shadow-xl
              transform transition-all duration-300 ease-out
              ${mobileMenuOpen 
                ? 'translate-y-0 opacity-100 pointer-events-auto' 
                : '-translate-y-4 opacity-0 pointer-events-none'}
            `}
          >
            <div className="px-4 py-4 space-y-2">
              <NavLink 
                to="/" 
                end 
                onClick={closeMobileMenu}
                className={({ isActive }) => 
                  `flex items-center px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    isActive 
                      ? 'bg-(--info-bg) text-(--info) border border-(--info-border)' 
                      : 'text-(--text-secondary) hover:bg-(--bg-secondary)'
                  }`
                }
              >
                Current Weather
              </NavLink>
              <NavLink 
                to="/historical" 
                onClick={closeMobileMenu}
                className={({ isActive }) => 
                  `flex items-center px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    isActive 
                      ? 'bg-(--info-bg) text-(--info) border border-(--info-border)' 
                      : 'text-(--text-secondary) hover:bg-(--bg-secondary)'
                  }`
                }
              >
                Historical Data
              </NavLink>

              <div className="border-t border-(--border-default) my-3" />

              <div className="flex items-center gap-3">
                <button
                  onClick={() => { toggleUnit(); closeMobileMenu() }}
                  className="flex-1 btn btn-secondary justify-center py-3"
                >
                  <Thermometer size={16} />
                  °{unit === 'celsius' ? 'C' : 'F'}
                </button>
                <button
                  onClick={() => { toggleTheme(); closeMobileMenu() }}
                  className="flex-1 btn btn-secondary justify-center py-3"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun size={16} className="text-amber-500" />
                      Light
                    </>
                  ) : (
                    <>
                      <Moon size={16} className="text-indigo-600" />
                      Dark
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* ═══════════ CONTENT (SCROLLABLE WITH TOP PADDING) ═══════════ */}
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/" element={<CurrentWeatherPage />} />
            <Route path="/historical" element={<HistoricalPage />} />
          </Routes>
        </main>

        {/* ═══════════ FOOTER ═══════════ */}
        <footer className="py-6 px-4 text-center">
          <p className="text-sm text-(--text-muted)">
            Built with ❤️ • Weather data from Open-Meteo
          </p>
        </footer>
      </div>
    </BrowserRouter>
  )
}