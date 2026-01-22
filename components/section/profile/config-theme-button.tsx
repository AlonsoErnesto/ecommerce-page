'use client'
import { SettingsIcon } from 'lucide-react'

export const ConfigThemeButton = () => {
  return (
    <button
      className="absolute bottom-2 right-2 cursor-pointer"
      onClick={() => {
        console.log('hola')
      }}
    >
      <SettingsIcon color="white" size={20} />
    </button>
  )
}
