import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isAuthenticated = localStorage.getItem('access_token')

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    window.location.href = '/'
  }

  return (
    <header className="bg-dark-card border-b border-dark-border sticky top-0 z-50">
      <nav className="container flex items-center justify-between h-16">
        <Link to="/" className="text-2xl font-bold gradient-text">
          SRE
        </Link>

        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>

        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:flex gap-8`}>
          <Link to="/#about" className="hover:text-accent-cyan">
            About
          </Link>
          <Link to="/#projects" className="hover:text-accent-cyan">
            Projects
          </Link>
          <Link to="/#skills" className="hover:text-accent-cyan">
            Skills
          </Link>
          <Link to="/#blog" className="hover:text-accent-cyan">
            Blog
          </Link>
          <Link to="/#contact" className="hover:text-accent-cyan">
            Contact
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/admin" className="hover:text-accent-cyan">
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="btn-secondary"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/admin" className="btn-primary">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}
