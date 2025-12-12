// scripts/bundle-check.ts
import * as fs from 'node:fs'

console.log('📦 Bundle Size Analysis')
console.log('======================')

// Función para obtener tamaño formateado
function formatSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const index = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, index)).toFixed(2)) + ' ' + sizes[index]
}

function getJsTotalSize(directionPath: string): number {
  let totalSize = 0
  if (!fs.existsSync(directionPath)) return 0

  const files = fs.readdirSync(directionPath)
  for (const file of files) {
    const fullPath = `${directionPath}/${file}`
    const stats = fs.statSync(fullPath)
    if (stats.isDirectory()) {
      totalSize += getJsTotalSize(fullPath)
    } else if (file.endsWith('.js')) {
      totalSize += stats.size
    }
  }
  return totalSize
}

// Check main bundle
try {
  const mainSize = fs.statSync('.next/static/chunks/main.js').size
  console.log(`Main bundle: ${formatSize(mainSize)}`)
} catch {
  console.log('Main bundle: Not found (run build first)')
}

// Check framework bundle
try {
  const frameworkSize = fs.statSync('.next/static/chunks/framework.js').size
  console.log(`Framework bundle: ${formatSize(frameworkSize)}`)
} catch {
  console.log('Framework bundle: Not found')
}

// Total JS size
try {
  const total = getJsTotalSize('.next/static')
  console.log(`Total JS: ${formatSize(total)}`)
} catch (error) {
  console.error(error)
  process.exitCode = 1
}

console.log('\n📊 Bundle Analysis Complete')
