import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react icons to prevent issues during rendering
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon" />,
  Trash2: () => <span data-testid="trash-icon" />,
  Check: () => <span data-testid="check-icon" />,
  X: () => <span data-testid="x-icon" />,
  Calendar: () => <span data-testid="calendar-icon" />,
  Clock: () => <span data-testid="clock-icon" />,
  Bell: () => <span data-testid="bell-icon" />
}));

describe('TaskItem Component', () => {
  const mockTask = {
    _id: '123',
    title: 'Test Task',
    description: 'Test Description',
    dueDate: '2023-12-31T12:00:00.000Z',
    priority: 'medium',
    completed: false,
    reminder: false,
    createdAt: '2023-01-01T12:00:00.000Z'
  };

  const mockDeleteTask = jest.fn();
  const mockUpdateTask = jest.fn();
  const mockToggleComplete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true);
  });

  test('displays delete loading state', async () => {
    // Mock delete task to delay execution so we can catch the loading state
    let resolveDelete;
    const deletePromise = new Promise((resolve) => {
      resolveDelete = resolve;
    });
    mockDeleteTask.mockReturnValue(deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockDeleteTask}
        onUpdateTask={mockUpdateTask}
        onToggleComplete={mockToggleComplete}
      />
    );

    const deleteButton = screen.getByTitle('Delete task');

    // Click delete
    fireEvent.click(deleteButton);

    // Check loading state
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();

    // Resolve the promise to clean up
    await act(async () => {
        resolveDelete();
    });
  });

  test('renders accessible labels in edit mode', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockDeleteTask}
        onUpdateTask={mockUpdateTask}
        onToggleComplete={mockToggleComplete}
      />
    );

    // Enter edit mode
    fireEvent.click(screen.getByTitle('Edit task'));

    // Check for accessible labels
    expect(screen.getByLabelText('Task title')).toBeInTheDocument();
    expect(screen.getByLabelText('Task description')).toBeInTheDocument();
    expect(screen.getByLabelText('Due Date')).toBeInTheDocument();
    expect(screen.getByLabelText('Priority')).toBeInTheDocument();
    expect(screen.getByLabelText('Remind')).toBeInTheDocument();
  });
});
