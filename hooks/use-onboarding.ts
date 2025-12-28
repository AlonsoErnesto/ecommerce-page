import { useMutation } from '@tanstack/react-query'

interface OnboardingPayload {
  userId: string
  role: 'vendedor' | 'cliente'
}

export function useOnboardingMutation() {
  return useMutation({
    mutationFn: async (payload: OnboardingPayload) => {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update profile')
      }

      return response.json()
    },
  })
}
