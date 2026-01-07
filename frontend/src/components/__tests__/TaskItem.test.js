import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskItem from '../TaskItem';

const mockTask = {
  _id: '1',
  title: 'Test Task',
  description: 'Test Description',
  completed: false,
  dueDate: '2023-12-31T12:00:00.000Z',
  priority: 'medium',
  reminder: false,
  createdAt: '2023-01-01T00:00:00.000Z'
};

describe('TaskItem Accessibility', () => {
  test('edit mode inputs have accessible labels', () => {
    // Mock window.confirm
    window.confirm = jest.fn(() => true);

    render(
      <TaskItem
        task={mockTask}
        onToggleComplete={jest.fn()}
        onDeleteTask={jest.fn()}
        onUpdateTask={jest.fn()}
      />
    );

    // Enter edit mode
    // The "Edit" button has text "Edit" inside it, so getByRole button with name "Edit" should work.
    // But it also has an icon. The text is distinct.
    fireEvent.click(screen.getByRole('button', { name: /Edit/i }));

    // These assertions are expected to fail initially because of missing aria-labels.
    // We are looking for inputs by their accessible name (label).
    expect(screen.getByRole('textbox', { name: /Task title/i })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /Task description/i })).toBeInTheDocument();

    // Select element has role 'combobox' or 'listbox' depending on browser/implementation,
    // but in HTML it is usually 'combobox' or just identified by LabelText.
    // Safest is getByLabelText for form controls when we want to verify the label association.
    expect(screen.getByLabelText(/Priority/i)).toBeInTheDocument();

    // Date input
    expect(screen.getByLabelText(/Due Date/i)).toBeInTheDocument();
  });
});
