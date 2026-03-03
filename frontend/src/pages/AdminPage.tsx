import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminAPI } from '../services/api'

export default function AdminPage() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isRegistering, setIsRegistering] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('access_token')
    if (token) {
      setIsLoggedIn(true)
    }
    setLoading(false)
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await adminAPI.login(email, password)
      localStorage.setItem('access_token', response.data.access_token)
      setIsLoggedIn(true)
      setEmail('')
      setPassword('')
    } catch (err) {
      setError('Invalid email or password')
      console.error('Login error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await adminAPI.register(email, password)
      localStorage.setItem('access_token', response.data.access_token)
      setIsLoggedIn(true)
      setEmail('')
      setPassword('')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed')
      console.error('Register error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    setIsLoggedIn(false)
    navigate('/')
  }

  if (loading) {
    return (
      <div className="container py-20">
        <p className="text-gray-400">Loading...</p>
      </div>
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-bg">
        <div className="max-w-md w-full mx-4 bg-dark-card border border-dark-border rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-6 gradient-text">
            {isRegistering ? 'Create Account' : 'Admin Login'}
          </h2>

          {error && (
            <div className="mb-4 bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-cyan"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-cyan"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? 'Please wait...' : (isRegistering ? 'Register' : 'Login')}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-accent-cyan hover:text-accent-blue text-sm"
            >
              {isRegistering ? 'Already have an account? Login' : "Don't have an account? Register"}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-20">
      <h2 className="text-4xl font-bold mb-12 gradient-text">Admin Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-2">Blog Posts</h3>
          <p className="text-gray-400 mb-4">Manage your blog articles</p>
          <button className="btn-secondary w-full">Manage Blog</button>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-2">Projects</h3>
          <p className="text-gray-400 mb-4">Manage your projects</p>
          <button className="btn-secondary w-full">Manage Projects</button>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-2">Skills</h3>
          <p className="text-gray-400 mb-4">Manage your skills</p>
          <button className="btn-secondary w-full">Manage Skills</button>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-2">Contact Messages</h3>
          <p className="text-gray-400 mb-4">View contact submissions</p>
          <button className="btn-secondary w-full">View Messages</button>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-2">Settings</h3>
          <p className="text-gray-400 mb-4">Update your profile</p>
          <button className="btn-secondary w-full">Settings</button>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-2">Account</h3>
          <p className="text-gray-400 mb-4">Manage your account</p>
          <button
            onClick={handleLogout}
            className="btn-secondary w-full text-red-400 border-red-600 hover:border-red-500"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="bg-dark-card border border-dark-border rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
        <div className="flex gap-4">
          <button className="btn-primary">Sync GitHub</button>
          <button className="btn-secondary">Export Data</button>
          <button className="btn-secondary">View Analytics</button>
        </div>
      </div>
    </div>
  )
}
