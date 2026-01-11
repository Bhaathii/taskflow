import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">Edit</span>,
  Trash2: () => <span data-testid="trash-icon">Trash</span>,
  Check: () => <span data-testid="check-icon">Check</span>,
  X: () => <span data-testid="x-icon">X</span>,
  Calendar: () => <span data-testid="calendar-icon">Calendar</span>,
  Clock: () => <span data-testid="clock-icon">Clock</span>,
  Bell: () => <span data-testid="bell-icon">Bell</span>,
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
  });

  test('renders task item with correct aria-labels in view mode', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Check edit button aria-label
    const editButton = screen.getByLabelText(`Edit task: ${mockTask.title}`);
    expect(editButton).toBeInTheDocument();

    // Check delete button aria-label
    const deleteButton = screen.getByLabelText(`Delete task: ${mockTask.title}`);
    expect(deleteButton).toBeInTheDocument();

    // Check checkbox aria-label
    const checkbox = screen.getByLabelText(`Mark task "${mockTask.title}" as complete`);
    expect(checkbox).toBeInTheDocument();
  });

  test('renders task item inputs with correct aria-labels in edit mode', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    // Enter edit mode
    const editButton = screen.getByLabelText(`Edit task: ${mockTask.title}`);
    fireEvent.click(editButton);

    // Check inputs have aria-labels
    expect(screen.getByLabelText('Edit task title')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit task description')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit due date')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit priority')).toBeInTheDocument();
  });

  test('updates aria-label when task completed state changes', () => {
    const completedTask = { ...mockTask, completed: true };
    render(
      <TaskItem
        task={completedTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    const checkbox = screen.getByLabelText(`Mark task "${mockTask.title}" as incomplete`);
    expect(checkbox).toBeInTheDocument();
  });
});
