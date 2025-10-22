import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Use the JSDOM environment for browser-like DOM APIs
    environment: 'jsdom',
    // Enable global APIs like `describe`, `it`, `expect` without importing them
    globals: true,
    // Specify files to include as tests
    include: ['src/**/*.test.ts'],
    // Optional: Setup files to run before each test file
    // This is useful for things like registering custom elements globally
    setupFiles: [], // You might add a setup file here if needed for global registrations
    // You can also configure coverage if you want
    coverage: {
      reporter: ['text', 'json', 'html'],
    },
  },
});