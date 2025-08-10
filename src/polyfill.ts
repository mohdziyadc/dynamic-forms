// Polyfill for global object in browser environment
interface CustomWindow extends Window {
  global?: typeof globalThis;
}

if (typeof window !== "undefined") {
  (window as CustomWindow).global = window;
}
