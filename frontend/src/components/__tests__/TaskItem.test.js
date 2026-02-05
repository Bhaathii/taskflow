import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react icons to avoid issues with rendering SVGs in tests
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">EditIcon</span>,
  Trash2: () => <span data-testid="trash-icon">TrashIcon</span>,
  Check: () => <span>CheckIcon</span>,
  X: () => <span>XIcon</span>,
  Calendar: () => <span>CalendarIcon</span>,
  Clock: () => <span>ClockIcon</span>,
  Bell: () => <span>BellIcon</span>,
  Loader2: ({ className }) => <span data-testid="loader-icon" className={className}>LoaderIcon</span>,
}));

describe('TaskItem Component', () => {
  const mockTask = {
    _id: '123',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: new Date().toISOString(),
    priority: 'medium'
  };

  const mockOnDeleteTask = jest.fn();
  const mockOnToggleComplete = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true); // Auto-confirm deletions
  });

  test('renders task details correctly', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onToggleComplete={mockOnToggleComplete}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('handles delete action with loading state', async () => {
    // Mock onDeleteTask to be slow so we can catch the loading state
    let resolveDelete;
    const deletePromise = new Promise((resolve) => {
      resolveDelete = resolve;
    });
    mockOnDeleteTask.mockReturnValue(deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onToggleComplete={mockOnToggleComplete}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    const deleteButton = screen.getByTitle('Delete task');

    // Click delete
    fireEvent.click(deleteButton);

    // Verify confirmation was asked
    expect(window.confirm).toHaveBeenCalledWith('Are you sure you want to delete this task?');

    // Check loading state
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(screen.getByTestId('loader-icon')).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();

    // Resolve the promise to finish the action
    await act(async () => {
      resolveDelete();
    });

    // Check function was called
    expect(mockOnDeleteTask).toHaveBeenCalledWith('123');
  });

  test('reverts loading state if delete fails', async () => {
    const deleteError = new Error('Delete failed');
    mockOnDeleteTask.mockRejectedValue(deleteError);

    // Spy on console.error to suppress the error message in test output
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onToggleComplete={mockOnToggleComplete}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    const deleteButton = screen.getByTitle('Delete task');

    await act(async () => {
        fireEvent.click(deleteButton);
    });

    expect(mockOnDeleteTask).toHaveBeenCalledWith('123');

    // Should be back to normal state
    await waitFor(() => {
        expect(screen.queryByText('Deleting...')).not.toBeInTheDocument();
        expect(screen.getByText('Delete')).toBeInTheDocument();
        expect(deleteButton).not.toBeDisabled();
    });

    consoleSpy.mockRestore();
  });
});
