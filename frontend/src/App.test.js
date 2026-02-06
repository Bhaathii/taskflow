import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

// Mock localStorage
const localStorageMock = (function() {
  let store = {};
  return {
    getItem: function(key) {
      return store[key] || null;
    },
    setItem: function(key, value) {
      store[key] = value.toString();
    },
    removeItem: function(key) {
      delete store[key];
    },
    clear: function() {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

test('renders TaskFlow title', async () => {
  render(<App />);
  // Use waitFor to handle any async rendering if necessary, though strict getByText should work if it renders immediately
  const titleElement = await screen.findByText(/TaskFlow/i);
  expect(titleElement).toBeInTheDocument();
});
