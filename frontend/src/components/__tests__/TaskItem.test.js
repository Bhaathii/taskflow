import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock Lucide icons to avoid potential issues in Jest
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="icon-edit" />,
  Trash2: () => <span data-testid="icon-trash" />,
  Check: () => <span data-testid="icon-check" />,
  X: () => <span data-testid="icon-x" />,
  Calendar: () => <span data-testid="icon-calendar" />,
  Clock: () => <span data-testid="icon-clock" />,
  Bell: () => <span data-testid="icon-bell" />,
}));

const mockTask = {
  _id: '1',
  title: 'Test Task',
  description: 'Test Description',
  completed: false,
  createdAt: new Date().toISOString(),
  dueDate: new Date().toISOString(),
  priority: 'medium',
  reminder: false,
};

describe('TaskItem Accessibility', () => {
  test('edit mode inputs have accessible labels', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={() => {}}
        onDeleteTask={() => {}}
        onUpdateTask={() => {}}
      />
    );

    // Enter edit mode
    // Note: The button currently has title="Edit task" but no aria-label,
    // but getByTitle works for title attribute.
    fireEvent.click(screen.getByTitle('Edit task'));

    // These should work if accessibility is correct
    // Using getAllByLabelText because there might be multiple matches or regex issues,
    // but getByLabelText is standard for uniqueness.

    expect(screen.getByLabelText(/Edit task title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Edit task description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Edit due date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Edit priority/i)).toBeInTheDocument();

    // Buttons
    expect(screen.getByLabelText(/Save changes/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Cancel editing/i)).toBeInTheDocument();
  });
});
