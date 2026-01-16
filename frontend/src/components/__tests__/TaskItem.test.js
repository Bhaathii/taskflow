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
    completed: false,
    priority: 'medium',
    createdAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    reminder: false
  };

  const mockOnToggleComplete = jest.fn();
  const mockOnDeleteTask = jest.fn();
  const mockOnUpdateTask = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders task details correctly', () => {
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
    expect(screen.getByText(/Medium Priority/i)).toBeInTheDocument();
  });

  test('calls onDeleteTask when delete button is clicked and confirmed', () => {
    window.confirm = jest.fn(() => true);

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    fireEvent.click(screen.getByTitle('Delete task'));
    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDeleteTask).toHaveBeenCalledWith('1');
  });

  test('does not call onDeleteTask when delete is cancelled', () => {
    window.confirm = jest.fn(() => false);

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    fireEvent.click(screen.getByTitle('Delete task'));
    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDeleteTask).not.toHaveBeenCalled();
  });

  test('enters edit mode when edit button is clicked', () => {
    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDeleteTask={mockOnDeleteTask}
        onUpdateTask={mockOnUpdateTask}
      />
    );

    fireEvent.click(screen.getByTitle('Edit task'));
    expect(screen.getByPlaceholderText('Task title')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Task description')).toBeInTheDocument();
  });
});
