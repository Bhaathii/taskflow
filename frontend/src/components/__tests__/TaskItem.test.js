import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span>EditIcon</span>,
  Trash2: () => <span>TrashIcon</span>,
  Check: () => <span>CheckIcon</span>,
  X: () => <span>XIcon</span>,
  Calendar: () => <span>CalendarIcon</span>,
  Clock: () => <span>ClockIcon</span>,
  Bell: () => <span>BellIcon</span>,
  Loader: () => <span>LoaderIcon</span>,
}));

describe('TaskItem', () => {
  const mockTask = {
    _id: '123',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    priority: 'medium',
  };

  const mockOnDeleteTask = jest.fn();
  const mockOnUpdateTask = jest.fn();
  const mockOnToggleComplete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true);
  });

  test('renders task details correctly', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
        onToggleComplete={mockOnToggleComplete}
      />
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('shows loading state during delete', async () => {
    // Mock onDeleteTask to be slow so we can see loading state
    let resolveDelete;
    const deletePromise = new Promise((resolve) => {
      resolveDelete = resolve;
    });
    mockOnDeleteTask.mockReturnValue(deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
        onToggleComplete={mockOnToggleComplete}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /delete/i });

    // Click delete
    fireEvent.click(deleteButton);

    // Should call confirm
    expect(window.confirm).toHaveBeenCalled();

    // Should show loading state
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(screen.getByText('LoaderIcon')).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();

    // Resolve promise
    await React.act(async () => {
      resolveDelete();
    });

    // In test environment, the component is still mounted.
    // So loading state should reset
    await waitFor(() => {
        expect(screen.queryByText('Deleting...')).not.toBeInTheDocument();
        expect(deleteButton).not.toBeDisabled();
    });
  });

  test('does not delete if confirm cancelled', () => {
    window.confirm.mockReturnValue(false);

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
        onToggleComplete={mockOnToggleComplete}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    expect(mockOnDeleteTask).not.toHaveBeenCalled();
    expect(screen.queryByText('Deleting...')).not.toBeInTheDocument();
  });
});
