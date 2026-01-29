import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock Lucide icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">Edit</span>,
  Trash2: () => <span data-testid="trash-icon">Delete</span>,
  Check: () => <span>Save</span>,
  X: () => <span>Cancel</span>,
  Calendar: () => <span>Date</span>,
  Clock: () => <span>Time</span>,
  Bell: () => <span>Bell</span>,
}));

describe('TaskItem Component', () => {
  const mockTask = {
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    dueDate: new Date().toISOString(),
    priority: 'medium',
    completed: false,
    reminder: false,
    createdAt: new Date().toISOString()
  };

  const mockOnDelete = jest.fn();
  const mockOnUpdate = jest.fn();
  const mockOnToggle = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true);
  });

  test('renders task details correctly', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDelete}
        onUpdateTask={mockOnUpdate}
        onToggleComplete={mockOnToggle}
      />
    );
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('enters edit mode and has accessible labels', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDelete}
        onUpdateTask={mockOnUpdate}
        onToggleComplete={mockOnToggle}
      />
    );

    // Enter edit mode
    fireEvent.click(screen.getByTitle('Edit task'));

    // Check for accessible labels
    expect(screen.getByLabelText('Task title')).toBeInTheDocument();
    expect(screen.getByLabelText('Task description')).toBeInTheDocument();

    // These might be tricky if the label text isn't exactly "Due Date" or "Priority"
    // In the code I plan to add: "Due Date", "Priority", "Remind"
    // Let's assume I will add those exact labels.
    // The previous code had visual labels for Date and Priority, but they weren't linked with htmlFor.
    // I will ensure they are linked.
    expect(screen.getByLabelText('Due Date')).toBeInTheDocument();
    expect(screen.getByLabelText('Priority')).toBeInTheDocument();
  });

  test('shows loading state during deletion', async () => {
    let resolveDelete;
    const deletePromise = new Promise((resolve) => {
      resolveDelete = resolve;
    });
    mockOnDelete.mockReturnValue(deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={mockOnDelete}
        onUpdateTask={mockOnUpdate}
        onToggleComplete={mockOnToggle}
      />
    );

    const deleteBtn = screen.getByTitle('Delete task');
    fireEvent.click(deleteBtn);

    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDelete).toHaveBeenCalledWith('1');

    // Should show loading text
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(deleteBtn).toBeDisabled();

    // Resolve promise
    resolveDelete();

    // Wait for button to reset or component to handle it
    await waitFor(() => {
      // In a real app, component unmounts. Here we just check functionality.
      // If we didn't unmount, it should go back (or stay disabled if we don't reset).
      // My implementation will reset if mounted.
    });
  });
});
