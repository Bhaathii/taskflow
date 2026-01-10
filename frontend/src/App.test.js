import { render, screen } from '@testing-library/react';
import App from './App';

test('renders taskflow title', () => {
  render(<App />);
  const linkElement = screen.getByText(/TaskFlow/i);
  expect(linkElement).toBeInTheDocument();
});
