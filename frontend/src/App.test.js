import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TaskFlow header', async () => {
  render(<App />);
  const headerElement = await screen.findByText(/TaskFlow/i);
  expect(headerElement).toBeInTheDocument();
});
