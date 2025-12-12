// scripts/analyze-bundle.ts
import * as fs from 'node:fs'
import path from 'node:path'

function getBundleSize(filePath: string): number {
  try {
    return fs.statSync(filePath).size
  } catch {
    return 0
  }
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const index = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, index)).toFixed(2)) + ' ' + sizes[index]
}

async function analyzeBundle() {
  console.log('🔍 Bundle Analysis Report')
  console.log('========================\n')

  // Verificar si existe .next
  if (!fs.existsSync('.next')) {
    throw new Error('❌ No .next directory found. Run build first.')
  }

  // Analizar chunks principales
  const chunks = [
    '.next/static/chunks/main.js',
    '.next/static/chunks/framework.js',
    '.next/static/chunks/webpack.js',
    '.next/static/chunks/polyfills.js',
  ]

  console.log('📦 Main Chunks:')
  let totalSize = 0

  for (const chunk of chunks) {
    const size = getBundleSize(chunk)
    totalSize += size
    if (size > 0) {
      console.log(`  ${path.basename(chunk)}: ${formatBytes(size)}`)
    }
  }

  // Analizar páginas
  console.log('\n📄 Pages:')
  const pagesDirectory = '.next/server/pages'
  if (fs.existsSync(pagesDirectory)) {
    const pages = fs
      .readdirSync(pagesDirectory)
      .filter((file) => file.endsWith('.html'))
      .map((file) => ({
        name: file,
        size: getBundleSize(path.join(pagesDirectory, file)),
      }))
      .toSorted((a, b) => b.size - a.size)
      .slice(0, 10)

    for (const page of pages) {
      console.log(`  ${page.name}: ${formatBytes(page.size)}`)
    }
  }

  // Total
  console.log(`\n📊 Total Bundle Size: ${formatBytes(totalSize)}`)

  // Recomendaciones
  console.log('\n💡 Recommendations:')
  if (totalSize > 500 * 1024) {
    console.log('  ⚠️  Bundle is large (>500KB). Consider:')
    console.log('     - Using dynamic imports')
    console.log('     - Code splitting')
    console.log('     - Removing unused dependencies')
  } else {
    console.log('  ✅ Bundle size is good!')
  }
}

try {
  await analyzeBundle()
} catch (error) {
  console.error(error)
  process.exitCode = 1
}
