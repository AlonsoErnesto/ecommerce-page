export default {
  "**/*.{ts,tsx}": [
    "bunx eslint --fix",
    "bunx prettier --write"
  ],
  "*.{js,jsx}": [
    "bunx eslint --fix",
    "bunx prettier --write"
  ],
  "*.{css,scss,md,json,yml,yaml}": "bunx prettier --write"
}
