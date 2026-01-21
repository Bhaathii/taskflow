import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Chatbot from '../Chatbot';

// Mock lucide-react icons because they might cause issues in tests if not transformed correctly
jest.mock('lucide-react', () => ({
  MessageCircle: () => <span data-testid="icon-message-circle" />,
  Send: () => <span data-testid="icon-send" />,
  X: () => <span data-testid="icon-x" />,
  Loader: () => <span data-testid="icon-loader" />,
}));

// Mock axios with factory to prevent Jest from parsing the ESM module
jest.mock('axios', () => ({
  post: jest.fn(() => Promise.resolve({ data: {} })),
  get: jest.fn(() => Promise.resolve({ data: {} })),
  create: jest.fn(() => ({
    get: jest.fn(() => Promise.resolve({ data: {} })),
    post: jest.fn(() => Promise.resolve({ data: {} })),
  })),
}));

describe('Chatbot Component Accessibility', () => {
  test('toggle button has accessible label', () => {
    render(<Chatbot tasks={[]} onAddTask={() => {}} userId="test-user" />);

    // Attempt to find by aria-label (this should fail initially)
    // We can also find by role='button' and check the attribute
    const toggleButton = screen.getByRole('button', { name: /Open TaskFlow Assistant/i });
    expect(toggleButton).toBeInTheDocument();
  });

  test('close button has accessible label', () => {
    render(<Chatbot tasks={[]} onAddTask={() => {}} userId="test-user" />);

    // Open the chat first
    const toggleButton = screen.getByRole('button', { name: /Open TaskFlow Assistant/i });
    fireEvent.click(toggleButton);

    const closeButton = screen.getByRole('button', { name: /Close chat assistant/i });
    expect(closeButton).toBeInTheDocument();
  });

  test('send button has accessible label', () => {
    render(<Chatbot tasks={[]} onAddTask={() => {}} userId="test-user" />);

    // Open the chat first
    const toggleButton = screen.getByRole('button', { name: /Open TaskFlow Assistant/i });
    fireEvent.click(toggleButton);

    const sendButton = screen.getByRole('button', { name: /Send message/i });
    expect(sendButton).toBeInTheDocument();
  });
});
