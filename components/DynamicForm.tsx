'use client'

import { useState, type ComponentType } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import { cn } from '@/lib/utils'
import formConfigs from '@/app/mockJson/forms.json'

interface DynamicFormProps {
  formKey: keyof typeof formConfigs
  apiEndpoint: string
}

export function DynamicForm({ formKey, apiEndpoint }: DynamicFormProps) {
  const formConfig = formConfigs[formKey]
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const { register, handleSubmit, reset, formState: { errors } } = useForm<Record<string, string>>()

  const getIcon = (name: string): ComponentType<{ className?: string }> => {
    return LucideIcons[name as keyof typeof LucideIcons] || LucideIcons.Send
  }

  const SubmitIcon = getIcon(formConfig.submitButton.icon)
  const SuccessIcon = getIcon(formConfig.statusIcons.success)
  const ErrorIcon = getIcon(formConfig.statusIcons.error)

  const onSubmit = async (data: Record<string, string>) => {
    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      const result = await response.json()
      if (response.ok) {
        setStatus('success')
        setMessage(result.message || 'Success!')
        reset()
      } else {
        setStatus('error')
        setMessage(result.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Unable to submit form. Please try again later.')
    }

    setTimeout(() => {
      setStatus('idle')
      setMessage('')
    }, 5000)
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      {formConfig.note && (
        <p className="text-sm text-gray-500">{formConfig.note}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {formConfig.fields.map((field) => {
          const isError = errors[field.name]
          return (
            <div key={field.name}>
              <label htmlFor={field.name} className="block text-sm font-medium mb-2">
                {field.label} {field.required && '*'}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  {...register(field.name)}
                  id={field.name}
                  rows={field.rows || 4}
                  className={cn(
                    'w-full px-4 py-3 rounded-xl glass resize-none',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500',
                    'placeholder:text-gray-400',
                    isError && 'ring-2 ring-red-500'
                  )}
                  placeholder={field.placeholder}
                />
              ) : (
                <input
                  {...register(field.name)}
                  id={field.name}
                  type={field.type}
                  className={cn(
                    'w-full px-4 py-3 rounded-xl glass',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500',
                    'placeholder:text-gray-400',
                    isError && 'ring-2 ring-red-500'
                  )}
                  placeholder={field.placeholder}
                />
              )}
              {isError && <p className="mt-1 text-sm text-red-500">{errors[field.name]?.message}</p>}
            </div>
          )
        })}
      </div>

      {/* Honeypot */}
      <input
        {...register(formConfig.honeypotField)}
        type="text"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Status messages */}
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'p-4 rounded-xl flex items-center gap-3',
            status === 'success' && 'glass bg-green-500/10 text-green-600 dark:text-green-400',
            status === 'error' && 'glass bg-red-500/10 text-red-600 dark:text-red-400'
          )}
        >
          {status === 'success' ? <SuccessIcon className="w-5 h-5" /> : <ErrorIcon className="w-5 h-5" />}
          <p>{message}</p>
        </motion.div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className={cn(
          'w-full px-8 py-4 rounded-2xl font-medium',
          'gradient-primary text-white shadow-glow',
          'hover:scale-105 transition-all duration-200',
          'focus:outline-none focus:ring-4 focus:ring-primary-500/50',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
          'flex items-center justify-center gap-2'
        )}
      >
        {status === 'loading' ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <SubmitIcon className="w-5 h-5" />
            {formConfig.submitButton.label}
          </>
        )}
      </button>
    </motion.form>
  )
}
