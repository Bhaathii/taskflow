import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import TaskItem from '../TaskItem';

// Mock lucide-react icons
jest.mock('lucide-react', () => ({
  Edit2: () => <span data-testid="edit-icon">EditIcon</span>,
  Trash2: () => <span data-testid="trash-icon">TrashIcon</span>,
  Check: () => <span data-testid="check-icon">CheckIcon</span>,
  X: () => <span data-testid="x-icon">XIcon</span>,
  Calendar: () => <span>Calendar</span>,
  Clock: () => <span>Clock</span>,
  Bell: () => <span>Bell</span>,
}));

describe('TaskItem Component', () => {
  const mockTask = {
    _id: '1',
    title: 'Test Task',
    description: 'Test Description',
    dueDate: '2023-12-31T12:00:00.000Z',
    completed: false,
    priority: 'medium',
    createdAt: '2023-12-01T12:00:00.000Z'
  };

  const mockHandlers = {
    onToggleComplete: jest.fn(),
    onDeleteTask: jest.fn(),
    onUpdateTask: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders task details correctly', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('checkbox has correct aria-label', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    // Desired state: includes task title
    const checkbox = screen.getByRole('checkbox', { name: `Mark as complete: ${mockTask.title}` });
    expect(checkbox).toBeInTheDocument();
  });

  test('edit button has correct aria-label', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    // Desired state: includes task title
    const editBtn = screen.getByRole('button', { name: `Edit task: ${mockTask.title}` });
    expect(editBtn).toBeInTheDocument();
  });

  test('delete button has correct aria-label', () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);
    // Desired state: includes task title
    const deleteBtn = screen.getByRole('button', { name: `Delete task: ${mockTask.title}` });
    expect(deleteBtn).toBeInTheDocument();
  });

  test('inputs in edit mode have accessible labels', async () => {
    render(<TaskItem task={mockTask} {...mockHandlers} />);

    // Click edit button
    const editBtn = screen.getByTitle('Edit task'); // Use title for now to find the button to click
    fireEvent.click(editBtn);

    // Now check for inputs with labels
    expect(screen.getByLabelText('Task title')).toBeInTheDocument();
    expect(screen.getByLabelText('Task description')).toBeInTheDocument();
    // Due date and Priority might need specific handling or just aria-labels
    expect(screen.getByLabelText('Due date')).toBeInTheDocument();
    expect(screen.getByLabelText('Priority')).toBeInTheDocument();
  });

  test('shows loading state when deleting', async () => {
    // Mock window.confirm
    window.confirm = jest.fn(() => true);

    // Make onDeleteTask return a promise we control
    let resolveDelete;
    const deletePromise = new Promise(resolve => { resolveDelete = resolve; });
    mockHandlers.onDeleteTask.mockReturnValue(deletePromise);

    render(<TaskItem task={mockTask} {...mockHandlers} />);

    // Find delete button - allow finding by title initially if aria-label fails (it will fail)
    // But for this test, let's assume we implement it.
    // If we can't find by aria-label, the test fails, which is fine.
    // To click it, we might need a fallback selector if we want to test step-by-step.
    // But since I'm implementing all at once, expecting the final state is correct.
    const deleteBtn = screen.getByRole('button', { name: `Delete task: ${mockTask.title}` });

    await act(async () => {
      fireEvent.click(deleteBtn);
    });

    expect(window.confirm).toHaveBeenCalled();
    expect(mockHandlers.onDeleteTask).toHaveBeenCalledWith('1');

    // Check for loading state
    expect(screen.getByText('Deleting...')).toBeInTheDocument();
    expect(deleteBtn).toBeDisabled();

    // Finish delete
    await act(async () => {
      resolveDelete();
    });

    // After delete resolves, the loading state should clear (or component unmounts)
    // If component unmounts, we can't assert on screen.
    // But since we mocked onDeleteTask and just resolved it, the parent (which controls the list) hasn't updated yet in this unit test context.
    // In a unit test, the parent isn't there to unmount us.
    // So the component stays mounted.
    // So we should see 'Deleting...' disappear?
    // Actually, our code sets isDeleting(false) only if mounted.
    // Since we are mocking the handler, the parent won't remove the prop.
    // So the component stays.
    // So isDeleting(false) should happen.

    // Wait for the state update
    expect(screen.queryByText('Deleting...')).not.toBeInTheDocument();
    expect(deleteBtn).not.toBeDisabled();
  });
});
