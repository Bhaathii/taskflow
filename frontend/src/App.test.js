import { render, screen } from '@testing-library/react';
import App from './App';

// Mock localStorage to bypass login
beforeEach(() => {
  Storage.prototype.getItem = jest.fn((key) => {
    if (key === 'user') return JSON.stringify({ name: 'Test User' });
    if (key === 'userId') return 'test-user-id';
    return null;
  });
});

// Mock child components to isolate App test
jest.mock('./components/Login', () => () => <div>Login Component</div>);
jest.mock('./components/TaskForm', () => () => <div>TaskForm Component</div>);
jest.mock('./components/TaskList', () => () => <div>TaskList Component</div>);
jest.mock('./components/UserProfile', () => () => <div>UserProfile Component</div>);
jest.mock('./components/Chatbot', () => () => <div>Chatbot Component</div>);

import { waitFor } from '@testing-library/react';

test('renders app with components when logged in', async () => {
  render(<App />);
  expect(screen.getByText(/TaskFlow/i)).toBeInTheDocument();
  expect(screen.getByText(/TaskForm Component/i)).toBeInTheDocument();

  // Wait for loading to finish and TaskList to appear
  await waitFor(() => {
    expect(screen.getByText(/TaskList Component/i)).toBeInTheDocument();
  });
});
