'use client'

import { ArrowLeft, ChevronRight, Github, Globe, Instagram, ShoppingBag, Twitter, User } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { useOnboardingMutation } from '@/hooks/use-onboarding'
import { canContinueOnboarding, createOnboardingPayload } from '@/lib/onboarding-validators'
import { createClient } from '@/utils/supabase/client'

// Using the roles requested by the user: Vendedor and Cliente
// but maintaining the visual style from the image
const options = [
  {
    id: 'vendedor',
    title: 'Vendedor',
    description: 'Quiero publicar productos y gestionar mis ventas de forma profesional.',
    icon: ShoppingBag,
  },
  {
    id: 'cliente',
    title: 'Cliente',
    description: 'Busco productos de calidad y una experiencia de compra segura.',
    icon: User,
  },
]

export default function OnboardingPage() {
  const [selectedRole, setSelectedRole] = useState<'vendedor' | 'cliente' | undefined>()
  const router = useRouter()
  const supabase = createClient()
  const onboardingMutation = useOnboardingMutation()

  const handleContinue = async () => {
    // Use validation function
    if (!canContinueOnboarding(selectedRole)) return

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      // Use payload creation function with validation
      const payload = createOnboardingPayload(user.id, selectedRole!)

      await onboardingMutation.mutateAsync(payload)

      router.push('/')
      router.refresh()
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred'
      alert('Error updating role: ' + errorMessage)
    }
  }

  const loading = onboardingMutation.isPending

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-[1200px] bg-white rounded-[32px] shadow-sm border border-zinc-100 flex overflow-hidden min-h-[800px]">
        {/* Left Sidebar */}
        <div className="w-[320px] bg-[#F9FAFB] border-r border-zinc-100 p-8 flex flex-col">
          <div className="flex items-center gap-2 mb-12">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45" />
            </div>
            <span className="font-bold text-xl tracking-tight">Untitled UI</span>
          </div>

          <div className="space-y-8 flex-1">
            <div>
              <h3 className="text-sm font-semibold text-zinc-900 mb-1">Chat to sales</h3>
              <p className="text-sm text-zinc-500 mb-2">Interested in switching? Speak to our team.</p>
              <a href="mailto:sales@untitledui.com" className="text-sm font-medium text-zinc-900 hover:underline">
                sales@untitledui.com
              </a>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-zinc-900 mb-1">Email support</h3>
              <p className="text-sm text-zinc-500 mb-2">We&apos;ll get back to you within 24 hours.</p>
              <a href="mailto:support@untitledui.com" className="text-sm font-medium text-zinc-900 hover:underline">
                support@untitledui.com
              </a>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-zinc-900 mb-1">Chat support</h3>
              <p className="text-sm text-zinc-500 mb-2">Chat to our staff 24/7 for instant support.</p>
              <div className="flex items-center gap-2">
                <button className="text-sm font-semibold text-zinc-900 hover:underline">Start live chat</button>
                <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  ONLINE
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-zinc-900 mb-1">Call us</h3>
              <p className="text-sm text-zinc-500 mb-2">Mon - Fri, 9:00 AM - 5:00 PM (UTC +10:00).</p>
              <p className="text-sm font-medium text-zinc-900">1300 132 642</p>
              <p className="text-sm font-medium text-zinc-900">+61 402 020 024</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-zinc-400 mt-auto">
            <Twitter className="w-5 h-5 cursor-pointer hover:text-zinc-600" />
            <Instagram className="w-5 h-5 cursor-pointer hover:text-zinc-600" />
            <Github className="w-5 h-5 cursor-pointer hover:text-zinc-600" />
            <Globe className="w-5 h-5 cursor-pointer hover:text-zinc-600" />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-16 flex flex-col items-center justify-center relative">
          <div className="max-w-xl w-full text-center mb-12">
            <div className="flex justify-center mb-8">
              <div className="w-10 h-10 rounded-full border-2 border-dashed border-zinc-200 animate-spin-slow flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-linear-to-tr from-zinc-800 to-zinc-400" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-zinc-900 mb-3 tracking-tight">
              ¿Qué perfil describe mejor tu actividad?
            </h2>
            <p className="text-lg text-zinc-500">
              Selecciona tu rol para personalizar tu experiencia en la plataforma.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 w-full max-w-2xl mb-12">
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedRole(option.id as 'vendedor' | 'cliente')}
                className={`relative p-6 rounded-2xl border-2 transition-all cursor-pointer group flex flex-col items-start w-full text-left ${
                  selectedRole === option.id
                    ? 'border-zinc-900 bg-zinc-50 ring-4 ring-zinc-900/5 shadow-sm'
                    : 'border-zinc-100 hover:border-zinc-200 bg-white'
                }`}
              >
                <div className="absolute top-4 right-4 focus:outline-none">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      selectedRole === option.id ? 'border-zinc-900 bg-zinc-900' : 'border-zinc-200'
                    }`}
                  >
                    {selectedRole === option.id && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                </div>

                <div
                  className={`p-3 rounded-xl mb-4 transition-colors ${
                    selectedRole === option.id
                      ? 'bg-white text-zinc-900 shadow-sm'
                      : 'bg-zinc-50 text-zinc-400 group-hover:text-zinc-600'
                  }`}
                >
                  <option.icon className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-bold text-zinc-900 mb-1">{option.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed text-left">{option.description}</p>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between w-full max-w-2xl mt-8">
            <button
              onClick={() => router.back()}
              className="px-6 py-2.5 flex items-center gap-2 text-zinc-600 font-semibold hover:text-zinc-900 transition-colors bg-white border border-zinc-200 rounded-xl hover:bg-zinc-50 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Go back
            </button>
            <button
              onClick={handleContinue}
              disabled={!selectedRole || loading}
              className="px-8 py-3 bg-zinc-900 text-white font-bold rounded-xl hover:bg-black transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-zinc-200 flex items-center gap-2"
            >
              {loading ? 'Redirigiendo...' : 'Continue'}
              {!loading && <ChevronRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
