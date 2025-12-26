import '@testing-library/jest-dom'

// Mock de next/navigation para App Router:
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      back: jest.fn(),
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
    }
  },
}))

// Mock de next/headers
jest.mock('next/headers', () => ({
  headers: () => new Map(),
  cookies: () => ({
    get: jest.fn(),
  }),
}))

// ResizeObserver Mock
globalThis.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
