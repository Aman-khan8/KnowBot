import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Zap, ArrowLeft } from 'lucide-react'
import { signup } from '../services/authService'
import { useAuth } from '../context/AuthContext'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import ErrorMessage from '../components/ui/ErrorMessage'

export default function SignupPage() {
  const navigate = useNavigate()
  const { saveUser } = useAuth()

  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6)
      e.password = 'Password must be at least 6 characters'
    return e
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
    setApiError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setLoading(true)
    try {
      const res = await signup(form.name, form.email, form.password)
      saveUser(res.data.user)
      navigate('/dashboard')
    } catch (err) {
      setApiError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0B0B0D] flex flex-col">
      {/* Top nav */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2A2A2F]">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-[6px] bg-[#F43F8C] flex items-center justify-center">
            <Zap size={14} className="text-white" fill="white" />
          </div>
          <span className="text-[15px] font-semibold text-[#F5F5F5]">KnowBot</span>
        </Link>
        <Link to="/login" className="text-sm text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors flex items-center gap-1">
          <ArrowLeft size={14} /> Sign in
        </Link>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[400px]">
          <div className="mb-7">
            <h1 className="text-[24px] font-semibold text-[#F5F5F5] mb-1.5">
              Create your account
            </h1>
            <p className="text-sm text-[#A1A1AA]">
              Start building AI-powered knowledge bots today.
            </p>
          </div>

          <div className="bg-[#111114] border border-[#2A2A2F] rounded-[12px] p-6">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <Input
                id="name"
                name="name"
                type="text"
                label="Full name"
                placeholder="Aman Sharma"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
                autoComplete="name"
              />
              <Input
                id="email"
                name="email"
                type="email"
                label="Work email"
                placeholder="you@company.com"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                autoComplete="email"
              />
              <Input
                id="password"
                name="password"
                type="password"
                label="Password"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={handleChange}
                error={errors.password}
                autoComplete="new-password"
              />

              {apiError && <ErrorMessage message={apiError} />}

              <Button
                type="submit"
                loading={loading}
                disabled={loading}
                className="w-full"
                size="lg"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </Button>
            </form>
          </div>

          <p className="text-sm text-[#71717A] mt-5 text-center">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-[#F43F8C] hover:text-[#FF5A9D] transition-colors font-medium"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
