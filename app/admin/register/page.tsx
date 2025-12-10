'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Eye, EyeOff, UserPlus, LogIn } from 'lucide-react'
import { registerSchema, type RegisterFormData } from '@/lib/validators'
import { cn } from '@/lib/utils'

export default function AdminRegister() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    setStatus('loading')
    setErrorMessage('')

    try {
      // Basic registration - in production, this should be handled server-side
      const response = await fetch('/api/admin/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      })

      const result = await response.json()

      if (response.ok) {
        // Store authentication token (in production, use secure HTTP-only cookies)
        localStorage.setItem('admin_token', result.token || 'authenticated')
        router.push('/admin/dashboard')
      } else {
        setStatus('error')
        setErrorMessage(result.error || 'Registration failed')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Unable to register. Please try again.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-2">Admin Registration</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Create your admin account to manage your website
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 p-8 rounded-2xl glass"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Full Name *
            </label>
            <input
              {...register('name')}
              type="text"
              id="name"
              className={cn(
                "w-full px-4 py-3 rounded-xl glass",
                "focus:outline-none focus:ring-2 focus:ring-primary-500",
                "placeholder:text-gray-400",
                errors.name && "ring-2 ring-red-500"
              )}
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address *
            </label>
            <input
              {...register('email')}
              type="email"
              id="email"
              className={cn(
                "w-full px-4 py-3 rounded-xl glass",
                "focus:outline-none focus:ring-2 focus:ring-primary-500",
                "placeholder:text-gray-400",
                errors.email && "ring-2 ring-red-500"
              )}
              placeholder="admin@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password *
            </label>
            <div className="relative">
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                id="password"
                className={cn(
                  "w-full px-4 py-3 rounded-xl glass pr-12",
                  "focus:outline-none focus:ring-2 focus:ring-primary-500",
                  "placeholder:text-gray-400",
                  errors.password && "ring-2 ring-red-500"
                )}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
              Confirm Password *
            </label>
            <div className="relative">
              <input
                {...register('confirmPassword')}
                type={showConfirmPassword ? 'text' : 'password'}
                id="confirmPassword"
                className={cn(
                  "w-full px-4 py-3 rounded-xl glass pr-12",
                  "focus:outline-none focus:ring-2 focus:ring-primary-500",
                  "placeholder:text-gray-400",
                  errors.confirmPassword && "ring-2 ring-red-500"
                )}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>

          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl glass bg-red-500/10 text-red-600 dark:text-red-400"
            >
              {errorMessage}
            </motion.div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className={cn(
              "w-full px-8 py-4 rounded-2xl font-medium flex items-center justify-center gap-2",
              "gradient-primary text-white hover-scale",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            {status === 'loading' ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Creating Account...
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                Create Account
              </>
            )}
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{' '}
              <a
                href="/admin"
                className="text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center gap-1"
              >
                <LogIn className="w-4 h-4" />
                Sign in here
              </a>
            </p>
          </div>
        </motion.form>
      </motion.div>
    </div>
  )
}