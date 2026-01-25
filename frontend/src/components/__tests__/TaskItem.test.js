import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">Edit Icon</span>,
  Trash2: () => <span data-testid="trash-icon">Trash Icon</span>,
  Check: () => <span data-testid="check-icon">Check Icon</span>,
  X: () => <span data-testid="x-icon">X Icon</span>,
  Calendar: () => <span data-testid="calendar-icon">Calendar Icon</span>,
  Clock: () => <span data-testid="clock-icon">Clock Icon</span>,
  Bell: () => <span data-testid="bell-icon">Bell Icon</span>,
}));

describe('TaskItem Accessibility', () => {
  const mockTask = {
    _id: '1',
    title: 'Buy Milk',
    description: '2% fat',
    completed: false,
    dueDate: new Date().toISOString(),
    priority: 'medium',
    reminder: false,
    createdAt: new Date().toISOString(),
  };

  const mockHandlers = {
    onToggleComplete: jest.fn(),
    onDeleteTask: jest.fn(),
    onUpdateTask: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('Edit and Delete buttons have accessible names with context', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);

    // We expect the accessible name to include the task title for better context
    // The test asserts the desired state.
    const editButton = screen.getByRole('button', { name: `Edit task: ${mockTask.title}` });
    const deleteButton = screen.getByRole('button', { name: `Delete task: ${mockTask.title}` });

    expect(editButton).toBeInTheDocument();
    expect(deleteButton).toBeInTheDocument();
  });

  test('Edit mode inputs have accessible names', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);

    // Find generic edit button to enter edit mode
    // We use a broader query here to ensure we can enter edit mode even if the label is generic "Edit"
    const editButton = screen.getByRole('button', { name: /edit/i });
    fireEvent.click(editButton);

    // Now in edit mode, inputs should have accessible labels
    expect(screen.getByRole('textbox', { name: /edit task title/i })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /edit task description/i })).toBeInTheDocument();

    // Date input doesn't have a specific role like 'date' in some browsers/jest versions,
    // so getByLabelText is reliable if the label is associated.
    expect(screen.getByLabelText(/edit due date/i)).toBeInTheDocument();

    // Priority select is a combobox
    expect(screen.getByRole('combobox', { name: /edit priority/i })).toBeInTheDocument();
  });
});
