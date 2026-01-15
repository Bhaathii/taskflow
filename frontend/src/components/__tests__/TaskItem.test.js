import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">EditIcon</span>,
  Trash2: () => <span data-testid="trash-icon">TrashIcon</span>,
  Check: () => <span>CheckIcon</span>,
  X: () => <span>XIcon</span>,
  Calendar: () => <span>CalendarIcon</span>,
  Clock: () => <span>ClockIcon</span>,
  Bell: () => <span>BellIcon</span>,
}));

describe('TaskItem UX Improvements', () => {
  const mockTask = {
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: new Date().toISOString(),
    priority: 'medium',
  };

  const mockDelete = jest.fn();
  const mockToggle = jest.fn();
  const mockUpdate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    // Mock window.confirm
    window.confirm = jest.fn(() => true);
  });

  test('delete button shows loading state and disables button', async () => {
    // Make delete take some time
    let resolveDelete;
    const deletePromise = new Promise((resolve) => {
      resolveDelete = resolve;
    });
    mockDelete.mockReturnValue(deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockDelete}
        onToggleComplete={mockToggle}
        onUpdateTask={mockUpdate}
      />
    );

    const deleteBtn = screen.getByTitle('Delete task');

    // Click delete
    fireEvent.click(deleteBtn);

    // Expect loading state
    expect(await screen.findByText('Deleting...')).toBeInTheDocument();

    const loadingBtn = screen.getByText('Deleting...');
    expect(loadingBtn.closest('button')).toBeDisabled();

    // Resolve the promise
    await act(async () => {
      resolveDelete();
    });

    // In success case, component stays in 'Deleting...' state until unmounted by parent.
    // So we confirm it is STILL disabled and showing 'Deleting...'
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(screen.getByText('Deleting...').closest('button')).toBeDisabled();
  });

  test('delete button resets state on error', async () => {
    // Make delete fail after delay
    let rejectDelete;
    const deletePromise = new Promise((_, reject) => {
      rejectDelete = reject;
    });
    mockDelete.mockReturnValue(deletePromise);

    // Suppress console.error
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockDelete}
        onToggleComplete={mockToggle}
        onUpdateTask={mockUpdate}
      />
    );

    const deleteBtn = screen.getByTitle('Delete task');
    fireEvent.click(deleteBtn);

    expect(await screen.findByText('Deleting...')).toBeInTheDocument();

    await act(async () => {
      rejectDelete(new Error('Failed'));
    });

    // Should revert to normal state
    await waitFor(() => {
        expect(screen.queryByText('Deleting...')).not.toBeInTheDocument();
    });
    expect(screen.getByTitle('Delete task')).toBeEnabled();

    consoleSpy.mockRestore();
  });

  test('action buttons have accessible labels containing task title', () => {
    render(
        <TaskItem
          task={mockTask}
          onDeleteTask={mockDelete}
          onToggleComplete={mockToggle}
          onUpdateTask={mockUpdate}
        />
      );

      // Check for aria-labels on Edit button
      const editBtn = screen.getByTitle('Edit task');
      expect(editBtn).toHaveAttribute('aria-label', `Edit task: ${mockTask.title}`);

      // Check for aria-labels on Delete button
      const deleteBtn = screen.getByTitle('Delete task');
      expect(deleteBtn).toHaveAttribute('aria-label', `Delete task: ${mockTask.title}`);

      // Check for aria-labels on Checkbox
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toHaveAttribute('aria-label', `Mark ${mockTask.title} as complete`);
  });
});
