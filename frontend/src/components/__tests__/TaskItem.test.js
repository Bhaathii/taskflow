import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react to avoid issues with icon rendering in tests
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">EditIcon</span>,
  Trash2: () => <span data-testid="delete-icon">DeleteIcon</span>,
  Check: () => <span data-testid="check-icon">CheckIcon</span>,
  X: () => <span data-testid="x-icon">XIcon</span>,
  Calendar: () => <span data-testid="calendar-icon">CalendarIcon</span>,
  Clock: () => <span data-testid="clock-icon">ClockIcon</span>,
  Bell: () => <span data-testid="bell-icon">BellIcon</span>,
}));

const mockTask = {
  _id: '1',
  title: 'Test Task',
  description: 'Test Description',
  completed: false,
  createdAt: '2023-01-01T12:00:00Z',
  priority: 'medium',
  dueDate: '2023-01-02T12:00:00Z',
  reminder: false
};

const mockHandlers = {
  onToggleComplete: jest.fn(),
  onDeleteTask: jest.fn(),
  onUpdateTask: jest.fn()
};

describe('TaskItem Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true);
  });

  test('renders task details correctly', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('calls onToggleComplete when checkbox is clicked', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    // There are multiple checkboxes (one for complete, one for reminder in edit mode potentially)
    // In view mode, there is only one.
    const checkbox = screen.getAllByRole('checkbox')[0];
    fireEvent.click(checkbox);
    expect(mockHandlers.onToggleComplete).toHaveBeenCalledWith(mockTask._id, mockTask.completed);
  });

  test('enters edit mode and displays inputs', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    const editButton = screen.getByTitle('Edit task');
    fireEvent.click(editButton);

    expect(screen.getByDisplayValue('Test Task')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Test Description')).toBeInTheDocument();
  });

  test('handles delete action', async () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    const deleteButton = screen.getByTitle('Delete task');

    // Wrap interaction in act to handle state updates
    await act(async () => {
      fireEvent.click(deleteButton);
    });

    expect(window.confirm).toHaveBeenCalled();
    expect(mockHandlers.onDeleteTask).toHaveBeenCalledWith(mockTask._id);
  });
});
