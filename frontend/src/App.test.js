import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

// Mock localStorage to simulate user not logged in initially or logged in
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

test('renders TaskFlow app title', () => {
  render(<App />);
  const titleElement = screen.getByText(/TaskFlow/i);
  expect(titleElement).toBeInTheDocument();
});
