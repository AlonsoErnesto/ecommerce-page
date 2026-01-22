'use client'
import { MoonIcon, PaintBrushIcon, SunIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'

const colors = [
  { name: 'Blue', value: 'blue', bgColor: 'bg-blue-600 dark:bg-blue-500', selectedColor: 'ring-blue-600' },
  { name: 'Purple', value: 'purple', bgColor: 'bg-purple-600 dark:bg-purple-500', selectedColor: 'ring-purple-600' },
  { name: 'Pink', value: 'pink', bgColor: 'bg-pink-600 dark:bg-pink-500', selectedColor: 'ring-pink-600' },
  { name: 'Green', value: 'green', bgColor: 'bg-emerald-600 dark:bg-emerald-500', selectedColor: 'ring-emerald-600' },
  { name: 'Orange', value: 'orange', bgColor: 'bg-orange-600 dark:bg-orange-500', selectedColor: 'ring-orange-600' },
]

export function CustomizationPanel() {
  const [enabled, setEnabled] = useState(true)
  const [selectedColor, setSelectedColor] = useState(colors[0].value)

  return (
    <Card className="h-full flex flex-col justify-between border-border/50 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-300 hover:shadow-md">
      <div>
        <CardHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <PaintBrushIcon className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-lg">Appearance</CardTitle>
              <CardDescription className="text-xs mt-1">
                Customize your store&apos;s theme and accent colors.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Dark Mode Switch */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 dark:bg-zinc-800/30 border border-transparent hover:border-border/50 transition-colors">
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-full ${enabled ? 'bg-zinc-900 text-white' : 'bg-orange-100 text-orange-500'}`}
              >
                {enabled ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-foreground">Dark Mode</span>
                <span className="text-xs text-muted-foreground">{enabled ? 'On' : 'Off'}</span>
              </div>
            </div>
            <Switch checked={enabled} onChange={setEnabled} />
          </div>

          {/* Branding Color Radio */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-foreground block">Accent Color</label>
            <RadioGroup
              label="Accent Color"
              value={selectedColor}
              onChange={setSelectedColor}
              options={colors}
              type="color-swatch"
              className="flex gap-2"
            />
          </div>
        </CardContent>
      </div>

      <CardFooter className="pt-4 border-t border-border/50">
        <button className="w-full text-sm text-center text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-1 py-2">
          <span>More preferences</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </CardFooter>
    </Card>
  )
}
