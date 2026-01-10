import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../TaskItem';

const mockTask = {
  _id: '1',
  title: 'Test Task',
  description: 'Test Description',
  completed: false,
  dueDate: '2023-12-25T10:00:00.000Z',
  priority: 'medium',
  reminder: false
};

const mockHandlers = {
  onToggleComplete: jest.fn(),
  onDeleteTask: jest.fn(),
  onUpdateTask: jest.fn()
};

test('renders task item with correct aria labels in view mode', () => {
  render(<TaskItem task={mockTask} {...mockHandlers} />);

  // Verify Edit and Delete buttons have specific aria-labels
  expect(screen.getByLabelText('Edit task: Test Task')).toBeInTheDocument();
  expect(screen.getByLabelText('Delete task: Test Task')).toBeInTheDocument();
});

test('shows edit inputs with aria labels when editing', () => {
  render(<TaskItem task={mockTask} {...mockHandlers} />);

  // Click edit button (finding by aria-label to confirm it works)
  const editButton = screen.getByLabelText('Edit task: Test Task');
  fireEvent.click(editButton);

  // Verify inputs have aria-labels
  expect(screen.getByLabelText('Edit task title')).toBeInTheDocument();
  expect(screen.getByLabelText('Edit task description')).toBeInTheDocument();
  expect(screen.getByLabelText('Edit due date')).toBeInTheDocument();
  expect(screen.getByLabelText('Edit priority')).toBeInTheDocument();
});
