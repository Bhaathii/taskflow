import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Chatbot from '../Chatbot';

// Mock axios
jest.mock('axios');

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  MessageCircle: () => <span data-testid="icon-message-circle">Icon</span>,
  Send: () => <span data-testid="icon-send">Icon</span>,
  X: () => <span data-testid="icon-x">Icon</span>,
  Loader: () => <span data-testid="icon-loader">Icon</span>,
}));

describe('Chatbot Accessibility', () => {
  test('toggle button has specific aria-label', () => {
    render(<Chatbot tasks={[]} onAddTask={() => {}} userId="test-user" />);

    // We can find it by title initially, but we want to ensure it has the aria-label
    // Note: getByRole('button', { name: ... }) computes the accessible name.
    // If we want to check for the attribute specifically:
    const toggleButton = screen.getByTitle('Open TaskFlow Assistant');
    expect(toggleButton).toHaveAttribute('aria-label', 'Open TaskFlow Assistant');
  });

  test('close button has accessible name', () => {
    render(<Chatbot tasks={[]} onAddTask={() => {}} userId="test-user" />);

    // Open the chatbot
    const toggleButton = screen.getByTitle('Open TaskFlow Assistant');
    fireEvent.click(toggleButton);

    // This should fail if the button has no text, no title, and no aria-label
    const closeButton = screen.getByRole('button', { name: /Close chat assistant/i });
    expect(closeButton).toBeInTheDocument();
  });

  test('send button has accessible name', () => {
    render(<Chatbot tasks={[]} onAddTask={() => {}} userId="test-user" />);

    // Open the chatbot
    const toggleButton = screen.getByTitle('Open TaskFlow Assistant');
    fireEvent.click(toggleButton);

    // This should fail if the button has no text, no title, and no aria-label
    const sendButton = screen.getByRole('button', { name: /Send message/i });
    expect(sendButton).toBeInTheDocument();
  });

  test('input receives focus when opened', () => {
    render(<Chatbot tasks={[]} onAddTask={() => {}} userId="test-user" />);

    const toggleButton = screen.getByTitle('Open TaskFlow Assistant');
    fireEvent.click(toggleButton);

    const input = screen.getByPlaceholderText(/Ask me anything/i);
    expect(input).toHaveFocus();
  });
});
