import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react icons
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
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    dueDate: '2023-01-01T12:00:00.000Z',
    priority: 'medium',
    reminder: false,
    completed: false,
    createdAt: '2023-01-01T10:00:00.000Z'
  };

  const mockOnToggleComplete = jest.fn();
  const mockOnDeleteTask = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    global.confirm = jest.fn(() => true); // Mock window.confirm
  });

  it('renders task details correctly', () => {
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

  it('has accessible inputs in edit mode', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Enter edit mode
    // The Edit button has text "Edit"
    fireEvent.click(screen.getByRole('button', { name: /edit/i }));

    // Check for accessible labels
    // These will fail initially until we implement them
    expect(screen.getByLabelText('Edit task title')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit task description')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit due date')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit priority')).toBeInTheDocument();
  });

  it('shows loading state when deleting', async () => {
    // Mock onDeleteTask to be slow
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

    const deleteBtn = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteBtn);

    // Should show loading text
    expect(await screen.findByText('Deleting...')).toBeInTheDocument();
    expect(deleteBtn).toBeDisabled();

    // Resolve the promise
    resolveDelete();

    // Wait for async operations to complete
    await waitFor(() => {
        expect(mockOnDeleteTask).toHaveBeenCalledWith('1');
    });
  });
});
