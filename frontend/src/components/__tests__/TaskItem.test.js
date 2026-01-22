
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskItem from '../TaskItem';
import '@testing-library/jest-dom';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">Edit</span>,
  Trash2: () => <span data-testid="trash-icon">Trash</span>,
  Check: () => <span data-testid="check-icon">Check</span>,
  X: () => <span data-testid="x-icon">X</span>,
  Calendar: () => <span data-testid="calendar-icon">Calendar</span>,
  Clock: () => <span data-testid="clock-icon">Clock</span>,
  Bell: () => <span data-testid="bell-icon">Bell</span>,
  Loader: () => <span data-testid="loader-icon">Loading</span>,
}));

describe('TaskItem Component', () => {
  const mockTask = {
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
    reminder: false,
    priority: 'medium'
  };

  const mockOnToggleComplete = jest.fn();
  const mockOnDeleteTask = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    global.confirm = jest.fn(() => true);
  });

  test('renders task details correctly', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('calls onDeleteTask when delete button is clicked and confirmed', async () => {
    mockOnDeleteTask.mockResolvedValue();

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /Delete task: Test Task/i });
    fireEvent.click(deleteButton);

    expect(global.confirm).toHaveBeenCalledWith('Are you sure you want to delete this task?');

    // Wait for the async operation
    await waitFor(() => {
        expect(mockOnDeleteTask).toHaveBeenCalledWith('1');
    });
  });

  test('shows loading state during deletion', async () => {
    // Create a promise we can control
    let resolveDelete;
    const deletePromise = new Promise((resolve) => {
        resolveDelete = resolve;
    });
    mockOnDeleteTask.mockReturnValue(deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /Delete task: Test Task/i });
    fireEvent.click(deleteButton);

    // Should show loading state
    expect(await screen.findByText('Deleting...')).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();

    // Resolve promise
    await React.act(async () => {
        resolveDelete();
    });

    // Since component would unmount in real app, but here we just resolve.
    // The component stays mounted in test, so it should reset.
    // Wait for it to reset
    await waitFor(() => {
        expect(screen.queryByText('Deleting...')).not.toBeInTheDocument();
    });
    expect(deleteButton).not.toBeDisabled();
  });

  test('does not call onDeleteTask when delete is cancelled', () => {
    global.confirm.mockReturnValue(false);

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    const deleteButton = screen.getByRole('button', { name: /Delete task: Test Task/i });
    fireEvent.click(deleteButton);

    expect(global.confirm).toHaveBeenCalled();
    expect(mockOnDeleteTask).not.toHaveBeenCalled();
  });

  test('uses accessible labels', () => {
     render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    expect(screen.getByRole('checkbox', { name: 'Mark task as complete: Test Task' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Edit task: Test Task' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete task: Test Task' })).toBeInTheDocument();
  });
});
