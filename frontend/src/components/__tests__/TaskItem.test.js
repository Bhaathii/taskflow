import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../TaskItem';
import { act } from 'react';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon" />,
  Trash2: () => <span data-testid="trash-icon" />,
  Check: () => <span data-testid="check-icon" />,
  X: () => <span data-testid="x-icon" />,
  Calendar: () => <span data-testid="calendar-icon" />,
  Clock: () => <span data-testid="clock-icon" />,
  Bell: () => <span data-testid="bell-icon" />,
}));

describe('TaskItem Component', () => {
  const mockTask = {
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    dueDate: '2023-12-31T12:00:00.000Z',
    priority: 'medium',
    completed: false,
    createdAt: '2023-01-01T10:00:00.000Z',
  };

  const mockOnToggleComplete = jest.fn();
  const mockOnDeleteTask = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    // Mock window.confirm
    window.confirm = jest.fn(() => true);
  });

  test('renders task details', () => {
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

  test('shows loading state when deleting', async () => {
    // Create a promise that we can resolve manually to simulate network delay
    let resolveDelete;
    const deletePromise = new Promise(resolve => {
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

    const deleteButton = screen.getByLabelText('Delete task');

    // Click delete
    await act(async () => {
      fireEvent.click(deleteButton);
    });

    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDeleteTask).toHaveBeenCalledWith('1');

    // Check for loading state
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();

    // Resolve the promise
    await act(async () => {
      resolveDelete();
    });
  });

  test('has accessible labels in edit mode', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Enter edit mode
    const editButton = screen.getByTitle('Edit task');
    fireEvent.click(editButton);

    // Check for inputs by accessible label
    expect(screen.getByLabelText('Edit task title')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit task description')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit due date')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit priority')).toBeInTheDocument();
  });
});
