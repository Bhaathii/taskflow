import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import TaskItem from '../TaskItem';

describe('TaskItem Component', () => {
  const mockTask = {
    _id: '123',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    priority: 'medium',
    createdAt: new Date().toISOString()
  };

  const mockOnDeleteTask = jest.fn();
  const mockOnToggleComplete = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    global.confirm = jest.fn(() => true); // Auto-confirm deletions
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

  test('shows loading state during deletion', async () => {
    // Make delete async and slow
    let resolveDelete;
    const deletePromise = new Promise(resolve => { resolveDelete = resolve; });
    mockOnDeleteTask.mockReturnValue(deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onToggleComplete={mockOnToggleComplete}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Look for button by partial accessible name or visible text if aria-label matches
    const deleteBtn = screen.getByRole('button', { name: /delete task/i });

    // Initial state
    expect(deleteBtn).not.toBeDisabled();
    expect(deleteBtn).toHaveTextContent('Delete');

    // Click delete
    await act(async () => {
        fireEvent.click(deleteBtn);
    });

    // Verify loading state
    expect(deleteBtn).toBeDisabled();
    expect(deleteBtn).toHaveTextContent('Deleting...');

    // Resolve the promise
    await act(async () => {
        resolveDelete();
    });

    // Check it was called
    expect(mockOnDeleteTask).toHaveBeenCalledWith('123');
  });

  test('has accessible labels for actions', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onToggleComplete={mockOnToggleComplete}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Edit button - verifying the specific aria-label logic
    const editBtn = screen.getByRole('button', { name: `Edit task: ${mockTask.title}` });
    expect(editBtn).toBeInTheDocument();

    // Delete button
    const deleteBtn = screen.getByRole('button', { name: `Delete task: ${mockTask.title}` });
    expect(deleteBtn).toBeInTheDocument();
  });
});
