'use client'

import { Chrome, Volume2 } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { createClient } from '@/utils/supabase/client'

export function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState<'signup' | 'login'>('signup')
  const router = useRouter()
  const supabase = createClient()

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setLoading(true)

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      })
      setLoading(false)
      if (error) {
        alert('Error signing up: ' + error.message)
      } else {
        router.push('/onboarding')
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      setLoading(false)
      if (error) {
        alert('Error logging in: ' + error.message)
      } else {
        router.refresh()
        router.push('/')
      }
    }
  }

  let buttonText = mode === 'signup' ? 'Create account' : 'Log in'
  if (loading) buttonText = 'Processing...'

  return (
    <div className="flex w-full max-w-6xl h-[700px] overflow-hidden rounded-[40px] bg-white shadow-2xl">
      {/* Left Side: Form */}
      <div className="flex-1 p-16 flex flex-col justify-center bg-white">
        <div className="w-full max-w-sm mx-auto">
          <h1 className="text-4xl font-medium text-zinc-900 mb-10 tracking-tight">
            {mode === 'signup' ? 'Create your account' : 'Log in to your account'}
          </h1>

          <button
            onClick={() => console.log('Google clicked')}
            className="w-full flex items-center justify-center gap-3 py-3 px-4 mb-8 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 border border-zinc-200 rounded-xl transition-all font-medium"
          >
            <Chrome className="w-5 h-5 text-red-500" />
            <span>{mode === 'signup' ? 'Sign up with Google' : 'Log in with Google'}</span>
          </button>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-zinc-500 mb-2">Email</label>
              <input
                className="w-full bg-white border border-zinc-200 p-3.5 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-100 focus:border-zinc-300 transition-all placeholder:text-zinc-400"
                type="email"
                placeholder="name@email.com"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-500 mb-2">Password</label>
              <input
                className="w-full bg-white border border-zinc-200 p-3.5 rounded-xl text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-100 focus:border-zinc-300 transition-all placeholder:text-zinc-400"
                type="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-zinc-900 hover:bg-black text-white font-medium py-4 rounded-xl transition-all mt-4 disabled:opacity-50 shadow-lg shadow-zinc-200"
            >
              {buttonText}
            </button>
          </form>

          <div className="mt-10 text-center text-sm">
            <span className="text-zinc-400">
              {mode === 'signup' ? 'Already have an account?' : "Don't have an account?"}
            </span>
            <button
              onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
              className="ml-1.5 text-zinc-600 hover:text-zinc-900 font-semibold underline underline-offset-4"
            >
              {mode === 'signup' ? 'Log in' : 'Sign up'}
            </button>
          </div>
        </div>
      </div>

      {/* Right Side: Image Card Container */}
      <div className="hidden lg:flex flex-1 p-4 bg-white">
        <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-zinc-950">
          <Image
            src="/onboarding-bg.png"
            alt="Onboarding Background"
            fill
            className="object-cover opacity-90"
            priority
          />

          {/* Top Left: Sound Icon */}
          <div className="absolute top-6 left-6">
            <div className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white/80 hover:bg-black/40 transition-colors cursor-pointer border border-white/10 shadow-lg">
              <Volume2 className="w-5 h-5" />
            </div>
          </div>

          {/* Bottom Floating UI */}
          <div className="absolute bottom-2 left-6 right-6 space-y-4">
            {/* AI Control Bar */}
            <div className="bg-white/95 backdrop-blur-xl p-3 rounded-2xl flex items-center justify-between border border-zinc-100 shadow-xl">
              <div className="flex items-center gap-3">
                <p className="text-zinc-800 text-center">
                  &ldquo; Queremos verte vendiendo todos tus productos totalmente facil! &ldquo;
                </p>
              </div>
            </div>

            {/* Tiny Footer Text */}
            <div className="text-center">
              <span className="text-white/60 text-[11px] font-medium tracking-tight">Try Brainwave 2.0 for free</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
