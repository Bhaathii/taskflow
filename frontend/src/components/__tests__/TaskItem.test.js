import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskItem from '../TaskItem';
import { act } from 'react';

// Mock lucide-react icons to avoid SVG rendering issues in tests
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon" />,
  Trash2: () => <span data-testid="trash-icon" />,
  Check: () => <span data-testid="check-icon" />,
  X: () => <span data-testid="x-icon" />,
  Calendar: () => <span data-testid="calendar-icon" />,
  Clock: () => <span data-testid="clock-icon" />,
  Bell: () => <span data-testid="bell-icon" />
}));

const mockTask = {
  _id: '1',
  title: 'Test Task',
  description: 'Test Description',
  completed: false,
  createdAt: new Date().toISOString(),
  priority: 'medium'
};

describe('TaskItem Component', () => {
  beforeEach(() => {
    // Mock window.confirm
    window.confirm = jest.fn(() => true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders task details correctly', () => {
    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={() => {}}
        onToggleComplete={() => {}}
        onUpdateTask={() => {}}
      />
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('shows loading state when deleting', async () => {
    let resolveDelete;
    const deletePromise = new Promise((resolve) => {
      resolveDelete = resolve;
    });
    const onDeleteTask = jest.fn(() => deletePromise);

    render(
      <TaskItem
        task={mockTask}
        onDeleteTask={onDeleteTask}
        onToggleComplete={() => {}}
        onUpdateTask={() => {}}
      />
    );

    // Find the delete button
    const deleteBtn = screen.getByRole('button', { name: /delete/i });

    // Click delete
    await act(async () => {
      fireEvent.click(deleteBtn);
    });

    expect(window.confirm).toHaveBeenCalled();

    // Check for loading state (this should fail initially)
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(deleteBtn).toBeDisabled();

    // Resolve the promise to finish the test cleanly
    await act(async () => {
      resolveDelete();
    });
  });
});
