import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskItem from '../TaskItem';
import { act } from 'react';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">Edit</span>,
  Trash2: () => <span data-testid="delete-icon">Delete</span>,
  Check: () => <span data-testid="check-icon">Check</span>,
  X: () => <span data-testid="x-icon">X</span>,
  Calendar: () => <span data-testid="calendar-icon">Calendar</span>,
  Clock: () => <span data-testid="clock-icon">Clock</span>,
  Bell: () => <span data-testid="bell-icon">Bell</span>,
}));

const mockTask = {
  _id: '1',
  title: 'Test Task',
  description: 'Test Description',
  completed: false,
  priority: 'medium',
  createdAt: '2023-10-24T10:00:00.000Z',
  dueDate: '2023-10-25T10:00:00.000Z',
};

const mockHandlers = {
  onToggleComplete: jest.fn(),
  onDeleteTask: jest.fn(),
  onUpdateTask: jest.fn(),
};

describe('TaskItem Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders task details correctly', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);

    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    // Use regex to match text that might be split by elements
    expect(screen.getByText(/medium/i)).toBeInTheDocument();
    expect(screen.getByText(/Priority/i)).toBeInTheDocument();
  });

  test('renders action buttons with aria-labels', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);

    const editButton = screen.getByRole('button', { name: `Edit task: ${mockTask.title}` });
    const deleteButton = screen.getByRole('button', { name: `Delete task: ${mockTask.title}` });

    expect(editButton).toBeInTheDocument();
    expect(deleteButton).toBeInTheDocument();
  });

  test('enters edit mode and shows accessible inputs', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);

    const editButton = screen.getByRole('button', { name: /Edit task/i });
    fireEvent.click(editButton);

    expect(screen.getByLabelText('Task title')).toBeInTheDocument();
    expect(screen.getByLabelText('Task description')).toBeInTheDocument();
    expect(screen.getByLabelText('Due date')).toBeInTheDocument();
    expect(screen.getByLabelText('Priority')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Save changes' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel editing' })).toBeInTheDocument();
  });

  test('shows loading state when deleting', async () => {
    const onDeleteTask = jest.fn().mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));
    jest.spyOn(window, 'confirm').mockImplementation(() => true);

    render(<TaskItem task={mockTask} {...mockHandlers} onDeleteTask={onDeleteTask} />);

    const deleteButton = screen.getByRole('button', { name: /Delete task/i });
    fireEvent.click(deleteButton);

    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();

    await waitFor(() => {
        expect(onDeleteTask).toHaveBeenCalledWith(mockTask._id);
    });
  });
});
