import React from 'react';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">EditIcon</span>,
  Trash2: () => <span data-testid="trash-icon">TrashIcon</span>,
  Check: () => <span data-testid="check-icon">CheckIcon</span>,
  X: () => <span data-testid="x-icon">XIcon</span>,
  Calendar: () => <span data-testid="calendar-icon">CalendarIcon</span>,
  Clock: () => <span data-testid="clock-icon">ClockIcon</span>,
  Bell: () => <span data-testid="bell-icon">BellIcon</span>,
}));

describe('TaskItem Component', () => {
  const mockTask = {
    _id: '123',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: new Date().toISOString(),
    dueDate: null,
    reminder: false,
    priority: 'medium'
  };

  const mockOnDeleteTask = jest.fn();
  const mockOnToggleComplete = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true);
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

  test('delete button shows loading state during deletion', async () => {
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

    // Find delete button
    // Initially it might just have title "Delete task"
    const deleteButton = screen.getByTitle('Delete task');

    // Click delete
    fireEvent.click(deleteButton);

    // Confirm dialog should be called
    expect(window.confirm).toHaveBeenCalled();

    // Check loading state
    // We expect the button to now say "Deleting..."
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();

    // Finish deletion
    await act(async () => {
      resolveDelete();
    });

    // Check if it returns to normal state (since parent didn't unmount it in this test)
    await waitFor(() => {
        expect(screen.queryByText('Deleting...')).not.toBeInTheDocument();
    });
    expect(deleteButton).not.toBeDisabled();
  });

  test('buttons have accessible names including task title', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onToggleComplete={mockOnToggleComplete}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // We check for aria-labels we intend to add
    const editButton = screen.getByTitle('Edit task');
    expect(editButton).toHaveAttribute('aria-label', 'Edit task: Test Task');

    const deleteButton = screen.getByTitle('Delete task');
    expect(deleteButton).toHaveAttribute('aria-label', 'Delete task: Test Task');
  });

  test('edit mode inputs have accessible names', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDeleteTask}
        onToggleComplete={mockOnToggleComplete}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Enter edit mode
    fireEvent.click(screen.getByTitle('Edit task'));

    // Check inputs
    const titleInput = screen.getByPlaceholderText('Task title');
    expect(titleInput).toHaveAttribute('aria-label', 'Edit task title');

    const descInput = screen.getByPlaceholderText('Task description');
    expect(descInput).toHaveAttribute('aria-label', 'Edit task description');

    // Find due date input (type datetime-local)
    // We can find it by display value or type.
    // Since we didn't set date, it might be empty.
    // Let's rely on adding an aria-label to it and finding by that label,
    // but for now we need to find it to assert it has the label.
    // We can use container.querySelector
    const dueDateInput = screen.getByDisplayValue((value, element) => {
        return element.type === 'datetime-local';
    });
    expect(dueDateInput).toHaveAttribute('aria-label', 'Edit due date');

    const prioritySelect = screen.getByDisplayValue('🟡 Medium');
    expect(prioritySelect).toHaveAttribute('aria-label', 'Edit priority');
  });
});
