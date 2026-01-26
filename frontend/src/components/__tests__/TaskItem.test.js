import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react to avoid icon rendering issues
jest.mock('lucide-react', () => ({
  Edit2: () => <span>EditIcon</span>,
  Trash2: () => <span>TrashIcon</span>,
  Check: () => <span>CheckIcon</span>,
  X: () => <span>XIcon</span>,
  Calendar: () => <span>CalendarIcon</span>,
  Clock: () => <span>ClockIcon</span>,
  Bell: () => <span>BellIcon</span>,
}));

describe('TaskItem Accessibility', () => {
  const mockTask = {
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    priority: 'medium',
    reminder: false,
  };

  const mockOnToggleComplete = jest.fn();
  const mockOnDeleteTask = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders view mode with accessible labels', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Checkbox should have dynamic label including title
    expect(screen.getByRole('checkbox', { name: `Mark "${mockTask.title}" as complete` })).toBeInTheDocument();

    // Buttons should have dynamic labels
    expect(screen.getByRole('button', { name: `Edit "${mockTask.title}"` })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: `Delete "${mockTask.title}"` })).toBeInTheDocument();
  });

  test('renders edit mode with accessible labels', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Enter edit mode
    // We can't use the accessible name yet because it doesn't exist, so find by text
    fireEvent.click(screen.getByText('Edit'));

    // Inputs should have specific aria-labels
    expect(screen.getByRole('textbox', { name: 'Edit task title' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Edit task description' })).toBeInTheDocument();
    // Date input might not be 'textbox', let's query by label directly
    expect(screen.getByLabelText('Edit due date')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Edit priority' })).toBeInTheDocument();

    // Action buttons
    expect(screen.getByRole('button', { name: 'Save changes' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel editing' })).toBeInTheDocument();
  });
});
