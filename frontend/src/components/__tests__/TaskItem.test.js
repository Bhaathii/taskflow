import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock Lucide icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">Edit</span>,
  Trash2: () => <span data-testid="trash-icon">Trash</span>,
  Check: () => <span data-testid="check-icon">Check</span>,
  X: () => <span data-testid="x-icon">X</span>,
  Calendar: () => <span data-testid="calendar-icon">Calendar</span>,
  Clock: () => <span data-testid="clock-icon">Clock</span>,
  Bell: () => <span data-testid="bell-icon">Bell</span>,
}));

describe('TaskItem', () => {
  const mockTask = {
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    dueDate: '2023-12-31T10:00:00.000Z',
    priority: 'medium',
    reminder: false,
    createdAt: '2023-12-01T10:00:00.000Z'
  };

  const mockOnToggleComplete = jest.fn();
  const mockOnDeleteTask = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(window, 'confirm').mockImplementation(() => true);
  });

  afterEach(() => {
    window.confirm.mockRestore();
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

  test('enters edit mode and has accessible inputs', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Click edit button
    fireEvent.click(screen.getByTitle('Edit task'));

    // Check for accessible inputs
    // These should exist with visually hidden labels
    expect(screen.getByLabelText(/Task title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Task description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Due Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Priority/i)).toBeInTheDocument();
    // For checkbox, "Remind" label wraps it, so getByLabelText should work
    expect(screen.getByLabelText(/Remind/i)).toBeInTheDocument();
  });

  test('delete button shows loading state', async () => {
    let resolveDelete;
    const deletePromise = new Promise(resolve => { resolveDelete = resolve; });
    mockOnDeleteTask.mockReturnValue(deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    const deleteBtn = screen.getByTitle('Delete task');

    // Click delete
    await act(async () => {
        fireEvent.click(deleteBtn);
    });

    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDeleteTask).toHaveBeenCalledWith('1');

    // Check for loading text
    expect(screen.getByText(/Deleting.../i)).toBeInTheDocument();
    expect(deleteBtn).toBeDisabled();

    // Resolve delete
    await act(async () => {
      resolveDelete();
    });

    // Component might be unmounted or state reset in real app, but here we just check it was called.
  });
});
